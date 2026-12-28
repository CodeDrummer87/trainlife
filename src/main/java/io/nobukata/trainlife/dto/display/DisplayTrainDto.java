package io.nobukata.trainlife.dto.display;

public record DisplayTrainDto(
        Long reportId,
        Long trainId,
        String trainNumber,
        String route,
        String trainType,
        String locoSeriesNumber,
        String attending,
        String handOverTime
) {}
