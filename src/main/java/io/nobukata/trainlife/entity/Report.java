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
@Table(name = "reports")
public class Report {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(nullable = false)
    private String attending;

    @Column(nullable = false)
    private String point;

    @Column(name = "handover_time", nullable = false)
    private String handoverTime;


    @ManyToMany(cascade = { CascadeType.PERSIST, CascadeType.MERGE })
    @JoinTable(
            name = "reports_trains",
            joinColumns = @JoinColumn(name = "report_id"),
            inverseJoinColumns = @JoinColumn(name = "train_id")
    )
    private Set<Train> trains = new HashSet<>();

    public void addTrain(Train train) {
        this.trains.add(train);
        train.getReports().add(this);
    }

    public void removeTrain(Train train) {
        this.trains.remove(train);
        train.getReports().remove(this);
    }
}
