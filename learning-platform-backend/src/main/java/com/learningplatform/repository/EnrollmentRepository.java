package com.learningplatform.repository;

import com.learningplatform.model.Enrollment;
import org.springframework.data.repository.reactive.ReactiveCrudRepository;

import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

public interface EnrollmentRepository extends ReactiveCrudRepository<Enrollment, Long> {
    Mono<Enrollment> findByStudentIdAndCourseId(Long studentId, Long courseId);

    Mono<Long> count();

    Flux<Enrollment> findByCourseId(Long courseId);

    Flux<Enrollment> findByStudentId(Long studentId);
}