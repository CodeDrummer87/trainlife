package io.nobukata.trainlife.service;

import io.nobukata.trainlife.dto.RailwayRegionDto;
import io.nobukata.trainlife.repository.RailwayRegionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class RailwayRegionService {

    private final RailwayRegionRepository railwayRegionRepository;

    @Transactional(readOnly = true)
    public List<RailwayRegionDto> getAllRailwayRegions() {
        return railwayRegionRepository.findAllByIsActiveTrue().stream()
                .map(r -> new RailwayRegionDto(
                        r.getId(),
                        r.getRailway().getId(),
                        r.getTitle()
                ))
                .toList();
    }
}
