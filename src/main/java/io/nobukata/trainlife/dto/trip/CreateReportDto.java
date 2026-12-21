package io.nobukata.trainlife.dto.trip;

import java.util.List;

public record CreateReportDto(
        ReportDto report,
        List<TripDto> trips
) {}
