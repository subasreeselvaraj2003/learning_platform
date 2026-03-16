package com.learningplatform.repository;

import com.learningplatform.model.Lesson;
import org.springframework.data.repository.reactive.ReactiveCrudRepository;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

public interface LessonRepository
        extends ReactiveCrudRepository<Lesson, Long> {
    Mono<Long> countByCourseId(Long courseId);

    Flux<Lesson> findByCourseId(Long courseId);

    Flux<Lesson> findByModuleId(Long moduleId);
}