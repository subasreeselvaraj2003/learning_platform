package com.learningplatform.repository;

import com.learningplatform.model.InstructorApplication;
import org.springframework.data.repository.reactive.ReactiveCrudRepository;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

public interface InstructorApplicationRepository extends ReactiveCrudRepository<InstructorApplication, Long> {
    Flux<InstructorApplication> findByStatus(String status);

    Mono<InstructorApplication> findByUserId(Long userId);
}
