package io.nobukata.trainlife.rest;

import io.nobukata.trainlife.dto.introduce.PositionDto;
import io.nobukata.trainlife.service.PositionService;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/positions")
@Tag(name = "✰ Positions", description = "Должности")
public class PositionController {

    private final PositionService positionService;


    @GetMapping
    public ResponseEntity<List<PositionDto>> getAllPositions() {
        return ResponseEntity.ok(positionService.getAllPositions());
    }
}
