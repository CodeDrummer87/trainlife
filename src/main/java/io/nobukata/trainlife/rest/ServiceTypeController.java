package io.nobukata.trainlife.rest;

import io.nobukata.trainlife.dto.introduce.ServiceTypeDto;
import io.nobukata.trainlife.service.ServiceTypeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/service-types")
public class ServiceTypeController {

    private final ServiceTypeService serviceTypeService;


    @GetMapping
    public ResponseEntity<List<ServiceTypeDto>> findAll() {
        return ResponseEntity.ok(serviceTypeService.getAllServiceTypes());
    }
}
