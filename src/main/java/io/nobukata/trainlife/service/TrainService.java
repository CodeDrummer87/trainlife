package io.nobukata.trainlife.service;

import io.nobukata.trainlife.dto.trip.CreateReportDto;
import io.nobukata.trainlife.dto.trip.TripDto;
import io.nobukata.trainlife.entity.*;
import io.nobukata.trainlife.exception.locomotive.LocomotiveDepotNotFoundException;
import io.nobukata.trainlife.exception.locomotive.LocomotiveNotFoundException;
import io.nobukata.trainlife.exception.locomotive.LocomotiveSeriesNotFoundException;
import io.nobukata.trainlife.exception.locomotive.LocomotiveTypeNotFoundException;
import io.nobukata.trainlife.exception.station.StationNotFoundException;
import io.nobukata.trainlife.exception.user.UserNotFoundException;
import io.nobukata.trainlife.repository.*;
import io.nobukata.trainlife.security.entity.Account;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class TrainService {

    private final TrainRepository trainRepository;
    private final ReportRepository reportRepository;
    private final UserRepository userRepository;
    private final StationRepository stationRepository;
    private final LocomotiveRepository locomotiveRepository;
    private final LocomotiveSeriesRepository locomotiveSeriesRepository;
    private final LocomotiveDepotRepository locomotiveDepotRepository;
    private final LocomotiveTypeRepository locomotiveTypeRepository;


    @Transactional
    public Map<String, String> addTrain(long userId, CreateReportDto dto, Account account) {

        //.:: Проверка пользователя
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new UserNotFoundException(".:: Пользователь не существует"));


        //.:: Формируем дату, время и пункт явки
        String date = LocalDate.parse(dto.report().date())
                .format(DateTimeFormatter.ofPattern("dd.MM.yyyy"));
        String time = dto.report().time();
        Station point = stationRepository.findById(dto.report().pointId())
                .orElseThrow(() -> new StationNotFoundException(".:: Станция не найдена"));

        Report report = new Report();
        report.setUser(user);
        report.setAttending("явка: " + date + "г. в " + time);
        report.setPoint(point.getTitle());
        report.setHandoverTime(dto.report().handoverTime());
        reportRepository.save(report);

        for (TripDto trip: dto.trips()) {
            //.:: Локомотив
            LocomotiveSeries series = locomotiveSeriesRepository.findById(trip.loco().seriesId())
                    .orElseThrow(() -> new LocomotiveSeriesNotFoundException(".:: Серия локомотива не существует"));
            Locomotive locomotive;
            if (locomotiveRepository.existsBySeriesTitleAndNumber(series.getTitle(), trip.loco().number())) {
                locomotive = locomotiveRepository.findBySeriesTitleAndNumber(series.getTitle(), trip.loco().number())
                        .orElseThrow(() -> new LocomotiveNotFoundException(".:: Локомотив не был сохранён ранее"));
            } else {
                LocomotiveType type = locomotiveTypeRepository.findById(trip.loco().typeId())
                        .orElseThrow(() -> new LocomotiveTypeNotFoundException(".:: Тип локомотива не определён"));
                LocomotiveDepot depot = locomotiveDepotRepository.findById(trip.loco().depotId())
                        .orElseThrow(() -> new LocomotiveDepotNotFoundException(".:: Локомотивное депо не существует"));

                locomotive = new Locomotive();
                locomotive.setType(type);
                locomotive.setSeries(series);
                locomotive.setNumber(trip.loco().number());
                locomotive.setDepot(depot);
                locomotive.setShoes(trip.loco().shoes());

                locomotiveRepository.save(locomotive);
            }
        }

        return Map.of("message", "Сохранение поездки от " + date + " (" + time + ')');
    }
}
