package io.nobukata.trainlife.service.file;

import io.nobukata.trainlife.config.StorageProperties;
import io.nobukata.trainlife.entity.file.LocomotivePhoto;
import io.nobukata.trainlife.exception.file.InvalidFileException;
import io.nobukata.trainlife.repository.file.LocomotivePhotoRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.tika.Tika;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import javax.imageio.ImageIO;
import java.awt.image.BufferedImage;
import java.io.IOException;
import java.io.InputStream;
import java.nio.file.*;
import java.util.Set;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class LocomotivePhotoService {

    private static final Tika TIKA = new Tika();
    private static final Set<String> ALLOWED_MIME = Set.of("image/jpeg", "image/png", "image/webp");
    private static final long MAX_FILE_SIZE = 10L * 1024 * 1024;

    private final StorageProperties storageProperties;
    private final LocomotivePhotoRepository photoRepository;

    @Transactional
    public LocomotivePhoto savePhoto(Long locomotiveId, String locomotiveTitle,
                                     MultipartFile file, Long uploadedBy) {
        if (file == null || file.isEmpty()) {
            throw new InvalidFileException("Файл пустой или не передан");
        }
        if (file.getSize() > MAX_FILE_SIZE) {
            throw new InvalidFileException("Файл слишком большой: максимум 10 МБ");
        }

        Path tempFile = null;
        try {

            tempFile = Files.createTempFile("loco-upload-", ".tmp");
            file.transferTo(tempFile);


            String realMime = detectRealMime(tempFile);
            if (!ALLOWED_MIME.contains(realMime)) {
                throw new InvalidFileException("Содержимое файла не соответствует изображению: " + realMime);
            }


            int[] dims = readDimensions(tempFile);


            Path uploadRoot = Paths.get(storageProperties.uploadDir())
                    .toAbsolutePath()
                    .normalize();
            Path targetDir = uploadRoot.resolve("locomotives").resolve(sanitizeBaseName(locomotiveTitle));
            Files.createDirectories(targetDir);


            String extension = extensionFor(realMime);
            String baseName = sanitizeBaseName(locomotiveTitle);
            Path target = resolveUniqueTarget(targetDir, baseName, extension)
                    .toAbsolutePath()
                    .normalize();


            Files.move(tempFile, target, StandardCopyOption.REPLACE_EXISTING);
            tempFile = null;


            LocomotivePhoto photo = new LocomotivePhoto();
            photo.setLocomotiveId(locomotiveId);
            photo.setStorageKey(uploadRoot.relativize(target).toString());
            photo.setOriginalName(file.getOriginalFilename());
            photo.setMimeType(realMime);
            photo.setSizeBytes(file.getSize());
            photo.setWidth(dims[0]);
            photo.setHeight(dims[1]);
            photo.setUploadedBy(uploadedBy);
            photoRepository.save(photo);

            log.info("Фото сохранено: locomotiveId={}, key={}", locomotiveId, photo.getStorageKey());
            return photo;

        } catch (IOException e) {
            throw new InvalidFileException("Не удалось сохранить файл: " + e.getMessage());
        } finally {
            if (tempFile != null) {
                try {
                    Files.deleteIfExists(tempFile);
                } catch (IOException ignored) {
                }
            }
        }
    }

    private String detectRealMime(Path tempFile) {
        try (InputStream in = Files.newInputStream(tempFile)) {
            return TIKA.detect(in);
        } catch (IOException e) {
            throw new InvalidFileException("Не удалось прочитать файл для проверки");
        }
    }

    private int[] readDimensions(Path tempFile) {
        try {
            BufferedImage img = ImageIO.read(tempFile.toFile());
            if (img == null) return new int[]{0, 0};
            return new int[]{img.getWidth(), img.getHeight()};
        } catch (IOException e) {
            return new int[]{0, 0};
        }
    }

    private String extensionFor(String mime) {
        return switch (mime) {
            case "image/jpeg" -> ".jpg";
            case "image/png"  -> ".png";
            case "image/webp" -> ".webp";
            default -> throw new InvalidFileException("Неподдерживаемый тип: " + mime);
        };
    }

    private String sanitizeBaseName(String title) {
        if (title == null || title.isBlank()) {
            return UUID.randomUUID().toString();
        }
        String cleaned = title.trim()
                .replaceAll("[^\\p{L}\\p{N}_-]+", "-")
                .replaceAll("-{2,}", "-")
                .replaceAll("^-|-$", "");
        return cleaned.isBlank() ? UUID.randomUUID().toString() : cleaned;
    }


    private Path resolveUniqueTarget(Path dir, String base, String ext) {
        Path candidate = dir.resolve(base + ext);
        if (!Files.exists(candidate)) return candidate;

        int i = 1;
        while (true) {
            candidate = dir.resolve(base + "(" + i + ")" + ext);
            if (!Files.exists(candidate)) return candidate;
            i++;
        }
    }
}
