package io.nobukata.trainlife.service;

import io.nobukata.trainlife.dto.LocomotiveSeriesDto;
import io.nobukata.trainlife.repository.LocomotiveSeriesRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class LocomotiveSeriesService {

    private final LocomotiveSeriesRepository locomotiveSeriesRepository;


    public List<LocomotiveSeriesDto> getAllLocomotiveSeries() {
        return locomotiveSeriesRepository.findAllByOrderByTitleAsc().stream()
                .map(s -> new LocomotiveSeriesDto(
                        s.getId(),
                        s.getTitle(),
                        s.getLocoType().getId()
                ))
                .toList();
    }
}
