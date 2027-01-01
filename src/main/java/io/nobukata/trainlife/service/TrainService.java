package io.nobukata.trainlife.service;

import io.nobukata.trainlife.dto.display.DisplayReportTrainDto;
import io.nobukata.trainlife.dto.display.DisplayTrainDto;
import io.nobukata.trainlife.dto.trip.CreateReportDto;
import io.nobukata.trainlife.dto.trip.TripDto;
import io.nobukata.trainlife.entity.*;
import io.nobukata.trainlife.exception.locomotive.*;
import io.nobukata.trainlife.exception.report.ReportTrainNotFoundException;
import io.nobukata.trainlife.exception.station.StationNotFoundException;
import io.nobukata.trainlife.exception.train.ReportToTrainRelationException;
import io.nobukata.trainlife.exception.train.TrainNotFoundException;
import io.nobukata.trainlife.exception.user.UserNotFoundException;
import io.nobukata.trainlife.repository.*;
import io.nobukata.trainlife.security.entity.Account;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.Map;
import java.util.Objects;
import java.util.Set;

@Service
@RequiredArgsConstructor
public class TrainService {

    private final ReportRepository reportRepository;
    private final TrainRepository trainRepository;
    private final UserRepository userRepository;
    private final StationRepository stationRepository;
    private final LocomotiveRepository locomotiveRepository;
    private final LocomotiveSeriesRepository locomotiveSeriesRepository;
    private final LocomotiveDepotRepository locomotiveDepotRepository;
    private final LocomotiveTypeRepository locomotiveTypeRepository;


    @Transactional
    public Map<String, Object> addTrain(long userId, CreateReportDto dto, Account account) {
        User user = findUser(userId);
        Report report = createReport(user, dto);

        Long firstLocomotiveId = null;

        for (TripDto trip : dto.trips()) {
            Locomotive locomotive = resolveOrCreateLocomotive(trip);
            if (firstLocomotiveId == null) {
                firstLocomotiveId = locomotive.getId();
            }

            Train train = new Train();
            train.setReport(report);
            train.setLocomotive(locomotive);
            String locoData = locomotive.getSeries().getTitle() + '-' + locomotive.getNumber() + " (" +
                    locomotive.getDepot().getShortTitle() + "), " + locomotive.getShoes() + "ТБ";
            train.setLocoData(locoData);

            String departureStation = getStationById(trip.departure().stationId()).getTitle();
            String arrivalStation = getStationById(trip.arrival().stationId()).getTitle();

            train.setRoute(departureStation + " - " + arrivalStation);
            train.setTrainType(trip.trainType());
            train.setNumber(trip.number());
            train.setDeparture(trip.departure().time() + "\n(" + trip.departure().signal() + ')');
            train.setData(extractData(trip));
            train.setBrakeTest(String.join(";", trip.brakeTests()));
            train.setPassedStations(String.join(";", trip.passStations()));
            train.setLimits(String.join(";", trip.limits()));
            train.setNotes(trip.notes());
            train.setStops(String.join(";", trip.stops()));
            train.setArrival(trip.arrival().time() + "\n(" + trip.arrival().signal() + ')');

            trainRepository.save(train);
        }
        assert firstLocomotiveId != null;
        return Map.of(
                "message", "Сохранение поездки [" + report.getAttending() + ']',
                "locomotiveId", firstLocomotiveId
        );
    }

    @Transactional(readOnly = true)
    public Page<DisplayTrainDto> getReportsTrains(long id, int page, int size, String sortBy) {
        String sortField = ALLOWED_SORTS.contains(sortBy) ? sortBy : "id";
        int safeSize = Math.min(Math.max(size, 1), 20);
        Pageable pageable = PageRequest.of(page, safeSize, Sort.by(sortField).descending());
        return trainRepository.findReportTrainsByUserId(id, pageable);
    }

    @Transactional(readOnly = true)
    public DisplayReportTrainDto getTrainFullData(long userId, long reportId, long trainId) {
        return trainRepository.getTrainFullData(userId, reportId, trainId)
                .orElseThrow(() -> new ReportTrainNotFoundException(".:: Невозможно загрузить данные поездки."));
    }


    @Transactional
    public void deleteReportsWithTrains(Account account, long reportId, long trainId) {
        long userId = account.getUser().getId();
        if (!trainRepository.existsByTrainAndReportAndUser(trainId, reportId, userId)) {
            throw new ReportTrainNotFoundException(".:: Поездка не найдена или недоступна.");
        }
        reportRepository.deleteById(reportId);
    }


    private static final Set<String> ALLOWED_SORTS = Set.of(
            "id", "attending", "handoverTime", "number", "route", "trainType"
    );

    private User findUser(long userId) {
        return userRepository.findById(userId)
                .orElseThrow(() -> new UserNotFoundException(".:: Пользователь не существует"));
    }

    private Station getStationById(long id) {
        return stationRepository.findById(id)
                .orElseThrow(() -> new StationNotFoundException(".:: Станция не найдена"));
    }

    private Report createReport(User user, CreateReportDto dto) {
        String date = LocalDate.parse(dto.report().date())
                .format(DateTimeFormatter.ofPattern("dd.MM.yyyy"));
        String time = dto.report().time();
        Station point = getStationById(dto.report().pointId());

        Report report = new Report();
        report.setUser(user);
        report.setAttending("явка: " + date + "г. в " + time);
        report.setPoint(point.getTitle());
        report.setHandoverTime(dto.report().handoverTime());
        return reportRepository.save(report);
    }

    private Locomotive resolveOrCreateLocomotive(TripDto trip) {
        LocomotiveSeries series = locomotiveSeriesRepository.findById(trip.loco().seriesId())
                .orElseThrow(() -> new LocomotiveSeriesNotFoundException(".:: Серия локомотива не существует"));

        return locomotiveRepository.findBySeriesTitleAndNumber(series.getTitle(), trip.loco().number())
                .orElseGet(() -> createLocomotive(trip, series));
    }

    private Locomotive createLocomotive(TripDto trip, LocomotiveSeries series) {
        LocomotiveType type = locomotiveTypeRepository.findById(trip.loco().typeId())
                .orElseThrow(() -> new LocomotiveTypeNotFoundException(".:: Тип локомотива не определён"));
        LocomotiveDepot depot = locomotiveDepotRepository.findById(trip.loco().depotId())
                .orElseThrow(() -> new LocomotiveDepotNotFoundException(".:: Локомотивное депо не существует"));

        Locomotive locomotive = new Locomotive();
        locomotive.setType(type);
        locomotive.setSeries(series);
        locomotive.setNumber(trip.loco().number());
        locomotive.setDepot(depot);
        locomotive.setShoes(trip.loco().shoes());
        return locomotiveRepository.save(locomotive);
    }

    private String extractData(TripDto t) {
        return switch (t.trainType()) {
            case "TRAIN" -> "Вес: " + t.train().weight() + ";Оси: " + t.train().axles() + ";УД: " + t.train().length() +
                    ";ХВ: " + t.train().tailCarNumber() + ";Закрепление: " + t.train().securing();
            case "DIT" -> String.join(";", t.dit());
            default -> "следование резервом";
        };
    }
}
