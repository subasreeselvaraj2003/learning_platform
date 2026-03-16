package com.learningplatform.service;

import com.learningplatform.dto.*;
import com.learningplatform.model.PasswordResetToken;
import com.learningplatform.model.User;
import com.learningplatform.repository.PasswordResetTokenRepository;
import com.learningplatform.repository.RoleRepository;
import com.learningplatform.repository.UserRepository;
import com.learningplatform.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Mono;

import java.time.LocalDateTime;
import java.util.UUID;

import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

@Service
@RequiredArgsConstructor
public class AuthService {

        private final UserRepository userRepository;
        private final RoleRepository roleRepository;
        private final PasswordResetTokenRepository tokenRepository;
        private final EmailService emailService;
        private final PasswordEncoder passwordEncoder;
        private final JwtUtil jwtUtil;

        // ✅ REGISTER
        public Mono<AuthResponse> register(RegisterRequest request) {
                return userRepository.findByEmail(request.getEmail())
                                .flatMap(user -> Mono.<AuthResponse>error(
                                                new ResponseStatusException(HttpStatus.CONFLICT,
                                                                "User already exists")))
                                .switchIfEmpty(createUserWithRole(request));
        }

        private Mono<AuthResponse> createUserWithRole(RegisterRequest request) {
                // Use requested role if present, default to STUDENT
                String roleName = (request.getRole() != null && !request.getRole().isEmpty())
                                ? request.getRole().toUpperCase()
                                : "STUDENT";

                return roleRepository.findByName(roleName)
                                .switchIfEmpty(Mono.error(
                                                new RuntimeException("Default role STUDENT not found in database")))
                                .flatMap(role -> {
                                        User user = User.builder()
                                                        .name(request.getName())
                                                        .email(request.getEmail())
                                                        .password(passwordEncoder.encode(request.getPassword()))
                                                        .roleId(role.getId())
                                                        .createdAt(LocalDateTime.now())
                                                        .build();

                                        return userRepository.save(user)
                                                        .map(savedUser -> {
                                                                String token = jwtUtil.generateToken(
                                                                                savedUser.getEmail(),
                                                                                role.getName());
                                                                return AuthResponse.builder()
                                                                                .token(token)
                                                                                .userId(savedUser.getId())
                                                                                .name(savedUser.getName())
                                                                                .role(role.getName())
                                                                                .build();
                                                        });
                                });
        }

        // ✅ FORGOT PASSWORD - Request Reset
        public Mono<Void> requestPasswordReset(String email) {
                return userRepository.findByEmail(email)
                                .flatMap(user -> {
                                        String token = UUID.randomUUID().toString();
                                        PasswordResetToken resetToken = PasswordResetToken.builder()
                                                        .userId(user.getId())
                                                        .token(token)
                                                        .expiryDate(LocalDateTime.now().plusMinutes(15))
                                                        .build();

                                        return tokenRepository.deleteByUserId(user.getId()) // Clear old tokens
                                                        .then(tokenRepository.save(resetToken))
                                                        .doOnNext(saved -> {
                                                                String resetLink = "http://localhost:5173/reset-password?token="
                                                                                + saved.getToken();
                                                                emailService.sendPasswordResetEmail(email, resetLink);
                                                        });
                                })
                                .then(); // Return success even if email not found for security (obscurity)
        }

        // ✅ RESET PASSWORD - Submit New Password
        public Mono<Void> resetPassword(String token, String newPassword) {
                return tokenRepository.findByToken(token)
                                .switchIfEmpty(Mono.error(new RuntimeException("Invalid or expired reset token")))
                                .flatMap(resetToken -> {
                                        if (resetToken.isExpired()) {
                                                return tokenRepository.delete(resetToken)
                                                                .then(Mono.error(new RuntimeException(
                                                                                "Reset token has expired")));
                                        }

                                        return userRepository.findById(resetToken.getUserId())
                                                        .flatMap(user -> {
                                                                user.setPassword(passwordEncoder.encode(newPassword));
                                                                return userRepository.save(user)
                                                                                .then(tokenRepository
                                                                                                .delete(resetToken));
                                                        });
                                });
        }

        // ✅ LOGIN
        public Mono<AuthResponse> login(LoginRequest request) {
                return userRepository.findByEmail(request.getEmail())
                                .switchIfEmpty(Mono.error(new ResponseStatusException(HttpStatus.UNAUTHORIZED,
                                                "Invalid email or password")))
                                .flatMap(user -> {
                                        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
                                                return Mono.error(new ResponseStatusException(HttpStatus.UNAUTHORIZED,
                                                                "Invalid email or password"));
                                        }

                                        return roleRepository.findById(user.getRoleId())
                                                        .switchIfEmpty(Mono
                                                                        .error(new ResponseStatusException(
                                                                                        HttpStatus.INTERNAL_SERVER_ERROR,
                                                                                        "User role not found")))
                                                        .map(role -> {
                                                                String token = jwtUtil.generateToken(
                                                                                user.getEmail(),
                                                                                role.getName());
                                                                return AuthResponse.builder()
                                                                                .token(token)
                                                                                .userId(user.getId())
                                                                                .name(user.getName())
                                                                                .role(role.getName())
                                                                                .build();
                                                        });
                                });
        }
}