package io.nobukata.trainlife.service;

import io.nobukata.trainlife.dto.introduce.TractionKindDto;
import io.nobukata.trainlife.repository.TractionKindRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TractionKindService {

    private final TractionKindRepository tractionKindRepository;


    public List<TractionKindDto> getAllTractionKinds() {
        return tractionKindRepository.findAll().stream()
                .map(t -> new TractionKindDto(
                  t.getId(),
                  t.getTitle()
                )).toList();
    }
}
