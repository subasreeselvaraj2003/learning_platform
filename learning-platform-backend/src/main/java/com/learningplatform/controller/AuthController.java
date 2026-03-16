package com.learningplatform.controller;

import com.learningplatform.dto.*;
import com.learningplatform.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Mono;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public Mono<AuthResponse> register(@Valid @RequestBody RegisterRequest request) {
        return authService.register(request);
    }

    @PostMapping("/login")
    public Mono<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        return authService.login(request);
    }

    @PostMapping("/forgot-password")
    public Mono<Void> forgotPassword(@RequestBody PasswordResetRequest request) {
        return authService.requestPasswordReset(request.getEmail());
    }

    @PostMapping("/reset-password")
    public Mono<Void> resetPassword(@RequestBody PasswordResetSubmit request) {
        return authService.resetPassword(request.getToken(), request.getNewPassword());
    }
}
