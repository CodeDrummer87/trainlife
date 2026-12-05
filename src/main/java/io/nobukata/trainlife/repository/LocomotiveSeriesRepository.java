package io.nobukata.trainlife.repository;

import io.nobukata.trainlife.entity.LocomotiveSeries;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LocomotiveSeriesRepository extends JpaRepository<LocomotiveSeries, Long> {

    List<LocomotiveSeries> findAllByOrderByTitleAsc();
}
