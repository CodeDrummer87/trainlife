package io.nobukata.trainlife.service;

import io.nobukata.trainlife.dto.introduce.PositionDto;
import io.nobukata.trainlife.repository.PositionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PositionService {

    private final PositionRepository positionRepository;


    public List<PositionDto> getAllPositions() {
        return positionRepository.findAll().stream()
                .map(p -> new PositionDto(
                        p.getId(),
                        p.getTitle()
                )).toList();
    }
}
