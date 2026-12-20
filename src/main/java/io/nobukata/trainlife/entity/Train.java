package io.nobukata.trainlife.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.HashSet;
import java.util.Set;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "trains")
public class Train {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "locomotive_id", nullable = false)
    private Locomotive locomotive;

    @Column(name = "loco_data", nullable = false)
    private String locoData;

    @Column(nullable = false)
    private String route;

    @Column(name = "is_train", nullable = false)
    private Boolean isTrain;

    @Column(name = "is_DIT", nullable = false)
    private Boolean isDIT;

    @Column(name = "is_LER", nullable = false)
    private Boolean isLER;

    private String number;
    private String departure;
    private String data;

    @Column(name = "brake_test", nullable = false)
    private String brakeTest;

    @Column(name = "passed_stations")
    private String passedStations;

    private String limits;
    private String notes;
    private String stops;
    private String arrival;


    @ManyToMany(mappedBy = "trains")
    private Set<Report> reports = new HashSet<>();
}
