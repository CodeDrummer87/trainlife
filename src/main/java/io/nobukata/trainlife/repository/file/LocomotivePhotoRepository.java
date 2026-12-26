package io.nobukata.trainlife.repository.file;

import io.nobukata.trainlife.entity.file.LocomotivePhoto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LocomotivePhotoRepository extends JpaRepository<LocomotivePhoto, Long> {

    List<LocomotivePhoto> findByLocomotiveIdOrderByUploadedAtAsc(Long locomotiveId);
    boolean existsByStorageKey(String storageKey);
}
