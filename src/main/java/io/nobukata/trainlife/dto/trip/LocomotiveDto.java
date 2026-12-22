package io.nobukata.trainlife.dto.trip;

public record LocomotiveDto(
        Long id,
        Long typeId,
        Long seriesId,
        String number,
        Long depotId,
        String shoes
) {}
