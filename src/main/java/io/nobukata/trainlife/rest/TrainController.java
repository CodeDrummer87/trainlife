package io.nobukata.trainlife.rest;

import io.nobukata.trainlife.dto.display.DisplayReportTrainDto;
import io.nobukata.trainlife.dto.display.DisplayTrainDto;
import io.nobukata.trainlife.security.entity.Account;
import io.nobukata.trainlife.service.TrainService;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/trains")
@Tag(name = "✰ Trains", description = "Поезда (поездки)")
public class TrainController {

    private final TrainService trainService;

    @GetMapping
    public ResponseEntity<Page<DisplayTrainDto>> list(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "13") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @AuthenticationPrincipal Account account) {
        long userId = account.getUser().getId();
        return ResponseEntity.ok(trainService.getReportsTrains(userId, page, size, sortBy));
    }

    @GetMapping("/selected")
    public ResponseEntity<DisplayReportTrainDto> fullData(
            @RequestParam Long reportId,
            @RequestParam Long trainId,
            @AuthenticationPrincipal Account account) {
        long userId = account.getUser().getId();
        return ResponseEntity.ok(trainService.getTrainFullData(userId, reportId, trainId));
    }
}
