package io.nobukata.trainlife.rest;

import io.nobukata.trainlife.dto.RailwayDto;
import io.nobukata.trainlife.service.RailwayService;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/railways")
@Tag(name = "✰ Railways", description = "Железные Дороги")
public class RailwayController {

    private final RailwayService railwayService;


    @GetMapping
    public ResponseEntity<List<RailwayDto>> getAllRailways() {
        return ResponseEntity.ok(railwayService.getAllRailwaysByIsActiveTrue());
    }
}
