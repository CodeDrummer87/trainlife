package io.nobukata.trainlife.service;

import io.nobukata.trainlife.dto.LocomotiveDepotAbbreviateDto;
import io.nobukata.trainlife.repository.LocomotiveDepotRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class LocomotiveDepotService {

    private final LocomotiveDepotRepository locomotiveDepotRepository;


    public List<LocomotiveDepotAbbreviateDto> getAllDepotsByRailwayIdAndIsActiveTrue(Long railwayId) {
        return locomotiveDepotRepository.findByRailwayIdAndIsActiveTrue(railwayId).stream()
                .map(d -> new LocomotiveDepotAbbreviateDto(
                        d.getId(),
                        d.getShortTitle(),
                        d.getRailway().getId()
                ))
                .toList();
    }

    public List<LocomotiveDepotAbbreviateDto> getAllDepots() {
        return locomotiveDepotRepository.findAllByIsActiveTrue().stream()
                .map(d -> new LocomotiveDepotAbbreviateDto(
                        d.getId(),
                        d.getShortTitle(),
                        d.getRailway().getId()
                ))
                .toList();
    }
}
