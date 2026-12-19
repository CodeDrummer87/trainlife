package io.nobukata.trainlife.service;

import io.nobukata.trainlife.dto.StationDto;
import io.nobukata.trainlife.repository.StationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class StationService {

    private final StationRepository stationRepository;

    @Transactional(readOnly = true)
    public List<StationDto> getStationsByHasTurnoutPointIsTrue(long id) {
        return stationRepository.findALLByRailwayRegionIdAndHasTurnoutPointIsTrueAndIsActiveIsTrueOrderByTitleAsc(id).stream()
                .map(s -> new StationDto(
                        s.getId(),
                        s.getTitle(),
                        s.getRailway().getAbbreviation(),
                        s.getCode(),
                        s.getHasTurnoutPoint(),
                        s.getIsObserved()
                ))
                .toList();
    }

    @Transactional(readOnly = true)
    public List<StationDto> getAllStationsByRailwayId(long id) {
        return stationRepository.findAllByRailwayIdAndIsActiveIsTrueOrderByTitleAsc(id).stream()
                .map(s -> new StationDto(
                        s.getId(),
                        s.getTitle(),
                        s.getRailway().getAbbreviation(),
                        s.getCode(),
                        s.getHasTurnoutPoint(),
                        s.getIsObserved()
                ))
                .toList();
    }
}
