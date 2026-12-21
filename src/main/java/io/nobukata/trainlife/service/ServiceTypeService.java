package io.nobukata.trainlife.service;

import io.nobukata.trainlife.dto.introduce.ServiceTypeDto;
import io.nobukata.trainlife.repository.ServiceTypeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ServiceTypeService {

    private final ServiceTypeRepository serviceTypeRepository;


    public List<ServiceTypeDto> getAllServiceTypes () {
        return serviceTypeRepository.findAll().stream()
                .map(s -> new ServiceTypeDto(
                    s.getId(),
                    s.getTitle()
                )).toList();
    }
}
