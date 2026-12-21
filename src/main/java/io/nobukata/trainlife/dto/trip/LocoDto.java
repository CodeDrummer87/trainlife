package io.nobukata.trainlife.dto.trip;

public record LocoDto(
        Long typeId,
        Long seriesId,
        String number,
        Long depotId,
        String shoes
) {}
