package io.nobukata.trainlife.rest;

import io.nobukata.trainlife.dto.StationDto;
import io.nobukata.trainlife.service.StationService;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/stations")
@Tag(name = "✰ Stations", description = "Станции")
public class StationController {

    private final StationService stationService;


    @GetMapping("/railway-region/{id}/with-turnout-point")
    public ResponseEntity<List<StationDto>> getStationsWithTurnoutPoint(@PathVariable Long id) {
        return ResponseEntity.ok(stationService.getStationsByHasTurnoutPointIsTrue(id));
    }

    @GetMapping("/railway/{id}")
    public ResponseEntity<List<StationDto>> getStationsByRailwayId(@PathVariable Long id) {
        return ResponseEntity.ok(stationService.getAllStationsByRailwayId(id));
    }
}
