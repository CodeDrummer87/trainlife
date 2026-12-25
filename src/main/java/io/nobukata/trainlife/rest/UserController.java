package io.nobukata.trainlife.rest;

import io.nobukata.trainlife.dto.introduce.IntroduceRequest;
import io.nobukata.trainlife.dto.UserDto;
import io.nobukata.trainlife.security.entity.Account;
import io.nobukata.trainlife.service.UserService;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/users")
@Tag(name = "✰ Users", description = "Пользователи")
public class UserController {

    private final UserService userService;


    @PostMapping("/introduce")
    public ResponseEntity<Map<String, String>> introduce(@Valid @RequestBody IntroduceRequest req, Authentication auth) {
        userService.introduce(auth.getName(), req);
        return ResponseEntity.ok(Map.of("message", "Данные сохранены. Спасибо!"));
    }

    @GetMapping("/current")
    public ResponseEntity<UserDto> getUser(Authentication auth) {
        if (auth == null || !(auth.getPrincipal() instanceof Account)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }
        return ResponseEntity.ok(userService.getUserWithDetailsByEmail(auth.getName()));
    }

}
