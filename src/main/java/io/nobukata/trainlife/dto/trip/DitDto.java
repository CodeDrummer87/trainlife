package io.nobukata.trainlife.dto.trip;

import java.util.List;

public record DitDto(
        String number,
        List<LocoDto> locomotives
) {}
