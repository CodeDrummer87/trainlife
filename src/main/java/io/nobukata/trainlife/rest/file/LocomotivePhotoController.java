package io.nobukata.trainlife.rest.file;

import io.nobukata.trainlife.entity.file.LocomotivePhoto;
import io.nobukata.trainlife.security.entity.Account;
import io.nobukata.trainlife.service.file.LocomotivePhotoService;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.security.Principal;
import java.util.Map;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/locomotive-photos")
@Tag(name = "✰ Locomotive Photos", description = "Фотографии Локомотивов")
public class LocomotivePhotoController {

    private final LocomotivePhotoService photoService;

    @PostMapping("/{id}/photo")
    public ResponseEntity<?> uploadPhoto(@PathVariable Long id,
                                         @RequestParam("file") MultipartFile file,
                                         @RequestParam("title") String title,
                                         @AuthenticationPrincipal Account account) {
        Long uploadedBy = account.getUser().getId();
        LocomotivePhoto photo = photoService.savePhoto(id, title, file, uploadedBy);
        return ResponseEntity.ok(Map.of(
                "id", photo.getId(),
                "storageKey", photo.getStorageKey(),
                "mimeType", photo.getMimeType(),
                "width", photo.getWidth(),
                "height", photo.getHeight()
        ));
    }
}
