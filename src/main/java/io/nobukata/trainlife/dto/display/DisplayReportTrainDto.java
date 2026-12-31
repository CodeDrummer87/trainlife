package io.nobukata.trainlife.dto.display;

public record DisplayReportTrainDto(
        Long reportId,
        String attending,
        String attendPoint,
        String handOverTime,

        Long locomotiveId,
        String locoData,

        String route,
        String trainType,
        String number,
        String data,

        String departure,
        String arrival,

        String brakeTests,
        String passedStations,
        String limits,
        String stops,
        String notes
) {}
