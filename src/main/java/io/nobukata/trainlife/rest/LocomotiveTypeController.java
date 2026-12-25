package io.nobukata.trainlife.rest;

import io.nobukata.trainlife.dto.LocomotiveTypeDto;
import io.nobukata.trainlife.service.LocomotiveTypeService;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/locomotive-types")
@Tag(name = "✰ Locomotive Types", description = "Типы локомотивов")
public class LocomotiveTypeController {

    private final LocomotiveTypeService locomotiveTypeService;


    @GetMapping
    public ResponseEntity<List<LocomotiveTypeDto>> getAllLocomotiveTypes() {
        return ResponseEntity.ok(locomotiveTypeService.getAllLocomotiveTypes());
    }
}
