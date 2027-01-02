package io.nobukata.trainlife.exception;

import io.nobukata.trainlife.exception.file.InvalidFileException;
import io.nobukata.trainlife.exception.locomotive.LocomotiveDepotNotFoundException;
import io.nobukata.trainlife.exception.locomotive.LocomotiveNotFoundException;
import io.nobukata.trainlife.exception.locomotive.LocomotiveSeriesNotFoundException;
import io.nobukata.trainlife.exception.locomotive.LocomotiveTypeNotFoundException;
import io.nobukata.trainlife.exception.report.ReportTrainNotFoundException;
import io.nobukata.trainlife.exception.station.StationNotFoundException;
import io.nobukata.trainlife.exception.train.EmptyTripListException;
import io.nobukata.trainlife.exception.train.ReportToTrainRelationException;
import io.nobukata.trainlife.exception.train.TrainNotFoundException;
import io.nobukata.trainlife.exception.user.LongPersonnelNumberExistsException;
import io.nobukata.trainlife.exception.user.NicknameAlreadyExistsException;
import io.nobukata.trainlife.exception.user.PersonnelNumberExistsException;
import io.nobukata.trainlife.exception.user.UserNotFoundException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.Map;

@RestControllerAdvice
public class AppExceptionHandler {

//region .:: User Exceptions :::
    @ExceptionHandler(NicknameAlreadyExistsException.class)
    public ResponseEntity<?> handleNicknameExists(NicknameAlreadyExistsException ex) {
        return ResponseEntity
                .status(HttpStatus.BAD_REQUEST)
                .body(Map.of("error", ex.getMessage()));
    }

    @ExceptionHandler(LongPersonnelNumberExistsException.class)
    public ResponseEntity<?> handleLongPersonnelNumberExists(LongPersonnelNumberExistsException ex) {
        return ResponseEntity
                .status(HttpStatus.BAD_REQUEST)
                .body(Map.of("error", ex.getMessage()));
    }

    @ExceptionHandler(PersonnelNumberExistsException.class)
    public ResponseEntity<?> handlePersonnelNumberExists(PersonnelNumberExistsException ex) {
        return ResponseEntity
                .status(HttpStatus.BAD_REQUEST)
                .body(Map.of("error", ex.getMessage()));
    }

    @ExceptionHandler(UserNotFoundException.class)
    public ResponseEntity<?> handleUserExists(UserNotFoundException ex) {
        return ResponseEntity
                .status((HttpStatus.BAD_REQUEST))
                .body(Map.of("error", ex.getMessage()));
    }

//endregion

//region .:: Station Exceptions :::

    @ExceptionHandler(StationNotFoundException.class)
    public ResponseEntity<?> handleStationExists(StationNotFoundException ex) {
        return ResponseEntity
                .status(HttpStatus.BAD_REQUEST)
                .body(Map.of("error", ex.getMessage()));
    }

//endregion

//region .:: Locomotive Exceptions :::

    @ExceptionHandler(LocomotiveNotFoundException.class)
    public ResponseEntity<?> handleLocomotiveExists(LocomotiveNotFoundException ex) {
        return ResponseEntity
                .status(HttpStatus.BAD_REQUEST)
                .body(Map.of("error", ex.getMessage()));
    }

    @ExceptionHandler(LocomotiveSeriesNotFoundException.class)
    public ResponseEntity<?> handleLocomotiveSeriesNotFound(LocomotiveSeriesNotFoundException ex) {
        return ResponseEntity
                .status(HttpStatus.BAD_REQUEST)
                .body(Map.of("error", ex.getMessage()));
    }

    @ExceptionHandler(LocomotiveTypeNotFoundException.class)
    public ResponseEntity<?> handleLocomotiveTypeNotFound(LocomotiveTypeNotFoundException ex) {
        return ResponseEntity
                .status(HttpStatus.BAD_REQUEST)
                .body(Map.of("error", ex.getMessage()));
    }

    @ExceptionHandler(LocomotiveDepotNotFoundException.class)
    public ResponseEntity<?> handleLocomotiveDepotNotFound(LocomotiveDepotNotFoundException ex) {
        return ResponseEntity
                .status(HttpStatus.BAD_REQUEST)
                .body(Map.of("error", ex.getMessage()));
    }

//endregion

//region .:: File Exceptions :::

    @ExceptionHandler(InvalidFileException.class)
    public ResponseEntity<?> handleInvalidFileException(InvalidFileException ex) {
        return ResponseEntity
                .status(HttpStatus.BAD_REQUEST)
                .body(Map.of("error", ex.getMessage()));
    }

//endregion

//region .:: Report Exception :::

    @ExceptionHandler(ReportTrainNotFoundException.class)
    public ResponseEntity<?> handleReportTrainNotFound(ReportTrainNotFoundException ex) {
        return ResponseEntity
                .status(HttpStatus.BAD_REQUEST)
                .body(Map.of("error", ex.getMessage()));
    }

    @ExceptionHandler(ReportToTrainRelationException.class)
    public ResponseEntity<?> handleReportToTrainRelation(ReportToTrainRelationException ex) {
        return ResponseEntity
                .status(HttpStatus.NOT_FOUND)
                .body(Map.of("error", ex.getMessage()));
    }

//endregion

//region .:: Train Exception :::

    @ExceptionHandler(TrainNotFoundException.class)
    public ResponseEntity<?> handleTrainNotFound(TrainNotFoundException ex) {
        return ResponseEntity
                .status(HttpStatus.NOT_FOUND)
                .body(Map.of("error", ex.getMessage()));
    }

    @ExceptionHandler(EmptyTripListException.class)
    public ResponseEntity<?> handleEmptyTripList(EmptyTripListException ex) {
        return ResponseEntity
                .status(HttpStatus.BAD_REQUEST)
                .body(Map.of("error", ex.getMessage()));
    }

//endregion
}
