package io.nobukata.trainlife.service.display;

import io.nobukata.trainlife.dto.display.DisplayReportTrainDto;
import io.nobukata.trainlife.dto.display.DisplayTrainDto;
import io.nobukata.trainlife.exception.report.ReportTrainNotFoundException;
import io.nobukata.trainlife.repository.ReportRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Set;

@Service
@RequiredArgsConstructor
public class ReportService {

    private final ReportRepository reportRepository;

    private static final Set<String> ALLOWED_SORTS = Set.of(
            "id", "attending", "handoverTime", "number", "route", "trainType"
    );


    @Transactional(readOnly = true)
    public Page<DisplayTrainDto> getReportsTrains(long id, int page, int size, String sortBy) {
        String sortField = ALLOWED_SORTS.contains(sortBy) ? sortBy : "id";
        int safeSize = Math.min(Math.max(size, 1), 20);
        Pageable pageable = PageRequest.of(page, safeSize, Sort.by(sortField).descending());
        return reportRepository.findReportTrainsByUserId(id, pageable);
    }

    @Transactional(readOnly = true)
    public DisplayReportTrainDto getTrainFullData(long userId, long reportId, long trainId) {
        return reportRepository.getTrainFullData(userId, reportId, trainId)
                .orElseThrow(() -> new ReportTrainNotFoundException(".:: Невозможно загрузить данные поездки."));
    }
}
