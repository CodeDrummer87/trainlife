package io.nobukata.trainlife.service.file;

import io.nobukata.trainlife.exception.file.InvalidFileException;
import org.apache.tika.Tika;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.io.InputStream;
import java.util.Set;

@Service
public class FileValidationService {

    private static final Tika TIKA = new Tika();

    private static final Set<String> ALLOWED_MIME = Set.of(
            "image/jpeg",
            "image/png",
            "image/webp"
    );

    private static final long MAX_FILE_SIZE = 10L * 1024 * 1024; //.:: 10 MB

    /**
     * Проверяет файл: размер, заявленный Content-Type и реальный MIME по magic bytes.
     * Бросает InvalidFileException, если файл не прошёл проверку.
     */
    public void validate(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new InvalidFileException("Файл пустой или не передан");
        }

        if (file.getSize() > MAX_FILE_SIZE) {
            throw new InvalidFileException("Файл слишком большой: максимум 10 МБ");
        }

        String declaredMime = file.getContentType();
        if (declaredMime == null || !ALLOWED_MIME.contains(declaredMime)) {
            throw new InvalidFileException("Недопустимый тип файла: " + declaredMime);
        }

        String realMime = detectRealMime(file);
        if (!ALLOWED_MIME.contains(realMime)) {
            throw new InvalidFileException(
                    "Содержимое файла не соответствует изображению: " + realMime);
        }
    }

    private String detectRealMime(MultipartFile file) {
        try (InputStream in = file.getInputStream()) {
            return TIKA.detect(in);
        } catch (IOException e) {
            throw new InvalidFileException("Не удалось прочитать файл для проверки");
        }
    }
}
