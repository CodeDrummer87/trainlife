package io.nobukata.trainlife.repository;

import io.nobukata.trainlife.dto.display.DisplayReportTrainDto;
import io.nobukata.trainlife.dto.display.DisplayTrainDto;
import io.nobukata.trainlife.entity.Train;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface TrainRepository extends JpaRepository<Train, Long> {

    @Query("""
            SELECT new io.nobukata.trainlife.dto.display.DisplayTrainDto(
                r.id,
                t.id,
                t.number,
                t.route,
                t.trainType,
                t.locoData,
                r.attending,
                r.handoverTime
            )
            FROM Train t
            JOIN t.report r
            WHERE r.user.id = :userId
            """)
    Page<DisplayTrainDto> findReportTrainsByUserId(@Param("userId") Long userId, Pageable pageable);

    @Query("""
            SELECT new io.nobukata.trainlife.dto.display.DisplayReportTrainDto(
                r.id,
                r.attending,
                r.point,
                r.handoverTime,
                t.locomotive.id,
                t.locoData,
                t.route,
                t.trainType,
                t.number,
                t.data,
                t.departure,
                t.arrival,
                t.brakeTest,
                t.passedStations,
                t.limits,
                t.stops,
                t.notes
            )
            FROM Train t
            JOIN t.report r
            WHERE r.user.id = :userId AND r.id = :reportId AND t.id = :trainId
            """)
    Optional<DisplayReportTrainDto> getTrainFullData(@Param("userId") Long userId,
                                                     @Param("reportId") Long reportId,
                                                     @Param("trainId") Long trainId);

    @Query("""
        SELECT COUNT(t) > 0
        FROM Train t
        JOIN t.report r
        WHERE t.id = :trainId
          AND r.id = :reportId
          AND r.user.id = :userId
        """)
    boolean existsByTrainAndReportAndUser(@Param("trainId") Long trainId,
                                          @Param("reportId") Long reportId,
                                          @Param("userId") Long userId);
}
