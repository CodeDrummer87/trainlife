package io.nobukata.trainlife.rest;

import io.nobukata.trainlife.dto.LocomotiveDepotAbbreviateDto;
import io.nobukata.trainlife.service.LocomotiveDepotService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/locomotive-depots")
public class LocomotiveDepotController {

    private final LocomotiveDepotService locomotiveDepotService;


    @GetMapping("/by-railway/{id}")
    public ResponseEntity<List<LocomotiveDepotAbbreviateDto>> findAllByRailwayId(@PathVariable Long id) {
        return ResponseEntity.ok(locomotiveDepotService.getAllDepotsByRailwayIdAndIsActiveTrue(id));
    }

    @GetMapping
    public ResponseEntity<List<LocomotiveDepotAbbreviateDto>> findAll() {
        return ResponseEntity.ok(locomotiveDepotService.getAllDepots());
    }
}
