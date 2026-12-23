package io.nobukata.trainlife.dto.trip;

import java.util.List;

public record TripDto(
        String trainType,

        LocoDto loco,
        String number,
        TrainDto train,
        List<String> dit,

        StationEventDto departure,
        StationEventDto arrival,

        List<String> brakeTests,
        List<String> passStations,
        List<String> limits,
        List<String> stops,

        String notes
) {}
