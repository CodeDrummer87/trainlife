package io.nobukata.trainlife.dto.trip;

import java.util.List;

public record TripDto(
        String trainType,

        LocoDto loco,
        TrainDto train,
        DitDto dit,
        LerDto ler,

        StationEventDto departure,
        StationEventDto arrival,

        List<String> brakeTests,
        List<PassStationDto> passStations,
        List<StopDto> stops,

        String notes
) {}
