package io.nobukata.trainlife.rest;

import io.nobukata.trainlife.dto.display.DisplayReportTrainDto;
import io.nobukata.trainlife.dto.display.DisplayTrainDto;
import io.nobukata.trainlife.dto.trip.CreateReportDto;
import io.nobukata.trainlife.security.entity.Account;
import io.nobukata.trainlife.service.TrainService;
import io.nobukata.trainlife.service.display.ReportService;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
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
    private final ReportService reportService;

    @PostMapping("/{id}")
    public ResponseEntity<Map<String, Object>> create(
            @PathVariable Long id,
            @RequestBody CreateReportDto dto,
            @AuthenticationPrincipal Account account) {
        return ResponseEntity.ok(trainService.addTrain(id, dto, account));
    }

    @GetMapping
    public ResponseEntity<Page<DisplayTrainDto>> list(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "13") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @AuthenticationPrincipal Account account) {
        long userId = account.getUser().getId();
        return ResponseEntity.ok(reportService.getReportsTrains(userId, page, size, sortBy));
    }

    @GetMapping("/selected")
    public ResponseEntity<DisplayReportTrainDto> fullData(
            @RequestParam Long reportId,
            @RequestParam Long trainId,
            @AuthenticationPrincipal Account account) {
            long userId = account.getUser().getId();
            return ResponseEntity.ok(reportService.getTrainFullData(userId, reportId, trainId));
    }
}
