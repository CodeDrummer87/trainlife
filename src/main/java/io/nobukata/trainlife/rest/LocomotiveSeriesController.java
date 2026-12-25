package io.nobukata.trainlife.rest;

import io.nobukata.trainlife.dto.LocomotiveSeriesDto;
import io.nobukata.trainlife.service.LocomotiveSeriesService;
import io.swagger.v3.oas.annotations.tags.Tag;
import io.swagger.v3.oas.annotations.tags.Tags;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/locomotive-series")
@Tag(name = "✰ Locomotive Series", description = "Серии Локомотивов")
public class LocomotiveSeriesController {

    private final LocomotiveSeriesService locomotiveSeriesService;


    @GetMapping
    public ResponseEntity<List<LocomotiveSeriesDto>> getLocomotiveSeries() {
        return ResponseEntity.ok(locomotiveSeriesService.getAllLocomotiveSeries());
    }
}
