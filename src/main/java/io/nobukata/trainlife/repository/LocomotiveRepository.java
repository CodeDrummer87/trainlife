package io.nobukata.trainlife.repository;

import io.nobukata.trainlife.entity.Locomotive;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface LocomotiveRepository extends JpaRepository<Locomotive, Long> {

    Boolean existsBySeriesTitleAndNumber(String title, String number);
    Optional<Locomotive> findBySeriesTitleAndNumber(String title, String number);
}
