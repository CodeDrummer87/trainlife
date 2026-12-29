package io.nobukata.trainlife.repository;

import io.nobukata.trainlife.dto.display.DisplayTrainDto;
import io.nobukata.trainlife.entity.Report;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface ReportRepository extends JpaRepository<Report, Long> {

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
            FROM Report r
            JOIN r.trains t
            WHERE r.user.id = :userId
            """)
    Page<DisplayTrainDto> findReportTrainsByUserId(@Param("userId") Long userId, Pageable pageable);
}
