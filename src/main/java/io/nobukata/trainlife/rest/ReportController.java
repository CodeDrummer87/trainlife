package io.nobukata.trainlife.rest;

import io.nobukata.trainlife.dto.trip.CreateReportDto;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/reports")
public class ReportController {

    @PostMapping
    public ResponseEntity<Void> create(@RequestBody CreateReportDto dto) {
        return ResponseEntity.ok().build();
    }
}
