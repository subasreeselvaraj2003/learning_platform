package com.learningplatform.repository;

import com.learningplatform.model.Progress;
import org.springframework.data.repository.reactive.ReactiveCrudRepository;

import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

public interface ProgressRepository extends ReactiveCrudRepository<Progress, Long> {

    Mono<Progress> findByUserIdAndLessonId(Long userId, Long lessonId);

    @org.springframework.data.r2dbc.repository.Query("SELECT COUNT(DISTINCT lesson_id) FROM progress WHERE user_id = :userId AND course_id = :courseId AND completed = true")
    Mono<Long> countDistinctCompletedLessons(Long userId, Long courseId);

    Mono<Long> countByUserIdAndCourseId(Long userId, Long courseId);

    Mono<Long> countByUserIdAndCourseIdAndCompletedTrue(Long userId, Long courseId);

    Flux<Progress> findByCourseId(Long courseId);
}