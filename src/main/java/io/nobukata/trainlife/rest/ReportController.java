package io.nobukata.trainlife.rest;

import io.nobukata.trainlife.dto.trip.CreateReportDto;
import io.nobukata.trainlife.security.entity.Account;
import io.nobukata.trainlife.service.TrainService;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/reports")
@Tag(name = "✰ Reports", description = "Явки (поездки)")
public class ReportController {

    private final TrainService trainService;

    @PostMapping("/{userId}")
    public ResponseEntity<Map<String, Object>> create(
            @PathVariable Long userId,
            @RequestBody CreateReportDto dto,
            @AuthenticationPrincipal Account account) {
        return ResponseEntity.ok(trainService.addTrain(userId, dto, account));
    }

    @DeleteMapping("/{reportId}/trains/{trainId}")
    public ResponseEntity<Void> delete(
            @PathVariable Long reportId,
            @PathVariable Long trainId,
            @AuthenticationPrincipal Account account) {
        trainService.deleteReportsWithTrains(account, reportId, trainId);
        return ResponseEntity.noContent().build();
    }
}
