package io.nobukata.trainlife.dto.trip;

public record ReportDto(
        String date,
        String time,
        Long pointId,
        String handoverTime
) {}
