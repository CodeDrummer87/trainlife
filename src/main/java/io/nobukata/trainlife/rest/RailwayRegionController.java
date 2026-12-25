package io.nobukata.trainlife.rest;

import io.nobukata.trainlife.dto.RailwayRegionDto;
import io.nobukata.trainlife.service.RailwayRegionService;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/railway-regions")
@Tag(name = "✰ Railway Regions", description = "Регионы обслуживания железных дорог")
public class RailwayRegionController {

    private final RailwayRegionService railwayRegionService;


    @GetMapping
    public ResponseEntity<List<RailwayRegionDto>> findAll() {
        return ResponseEntity.ok(railwayRegionService.getAllRailwayRegions());
    }
}
