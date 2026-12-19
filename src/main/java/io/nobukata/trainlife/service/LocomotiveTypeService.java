package io.nobukata.trainlife.service;

import io.nobukata.trainlife.dto.LocomotiveTypeDto;
import io.nobukata.trainlife.repository.LocomotiveTypeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class LocomotiveTypeService {

    private final LocomotiveTypeRepository locomotiveTypeRepository;


    public List<LocomotiveTypeDto> getAllLocomotiveTypes() {
        return locomotiveTypeRepository.findAll().stream()
                .map(t -> new LocomotiveTypeDto(
                        t.getId(),
                        t.getTitle()
                )).toList();
    }
}
