package io.nobukata.trainlife.rest;

import io.nobukata.trainlife.dto.introduce.TractionKindDto;
import io.nobukata.trainlife.service.TractionKindService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/traction-kinds")
public class TractionKindController {

    private final TractionKindService tractionKindService;


    @GetMapping
    public ResponseEntity<List<TractionKindDto>> getTractionKinds() {
        return ResponseEntity.ok(tractionKindService.getAllTractionKinds());
    }
}
