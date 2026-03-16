package com.learningplatform.repository;

import com.learningplatform.model.PasswordResetToken;
import org.springframework.data.repository.reactive.ReactiveCrudRepository;
import reactor.core.publisher.Mono;

public interface PasswordResetTokenRepository extends ReactiveCrudRepository<PasswordResetToken, Long> {
    Mono<PasswordResetToken> findByToken(String token);
    Mono<Void> deleteByUserId(Long userId);
}
