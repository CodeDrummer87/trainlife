package io.nobukata.trainlife.dto.trip;

public record StationEventDto(
        Long stationId,
        String time,
        String signal
) {}
