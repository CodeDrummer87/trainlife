package io.nobukata.trainlife.service;

import io.nobukata.trainlife.dto.trip.LocomotiveDto;
import io.nobukata.trainlife.entity.Locomotive;
import io.nobukata.trainlife.exception.locomotive.LocomotiveNotFoundException;
import io.nobukata.trainlife.repository.LocomotiveRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class LocomotiveService {

    private final LocomotiveRepository locomotiveRepository;


    @Transactional
    public LocomotiveDto findBySeriesAndNumber(String series, String number) {
        Locomotive loco = locomotiveRepository.findBySeriesTitleAndNumber(series, number)
                .orElseThrow(() -> new LocomotiveNotFoundException(".:: Локомотив не был сохранён ранее"));
        return new LocomotiveDto(
                loco.getId(),
                loco.getType().getId(),
                loco.getSeries().getId(),
                loco.getNumber(),
                loco.getDepot().getId(),
                loco.getShoes()
        );
    }
}
