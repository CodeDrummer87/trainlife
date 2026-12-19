package io.nobukata.trainlife.service;

import io.nobukata.trainlife.dto.RailwayDto;
import io.nobukata.trainlife.repository.RailwayRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class RailwayService {

    private final RailwayRepository railwayRepository;


    public List<RailwayDto> getAllRailwaysByIsActiveTrue() {
        return railwayRepository.findAllByIsActiveTrue().stream()
                .map(r -> new RailwayDto(
                        r.getId(),
                        r.getFullTitle(),
                        r.getAbbreviation(),
                        r.getCode()))
                .toList();
    }
}
