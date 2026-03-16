package com.learningplatform.service;

import com.learningplatform.model.Progress;
import com.learningplatform.repository.ProgressRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Mono;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class ProgressService {

        private final ProgressRepository progressRepository;
        private final EnrollmentService enrollmentService;

        public Mono<Progress> markLessonCompleted(Long userId, Long courseId, Long lessonId) {
                return progressRepository.findByUserIdAndLessonId(userId, lessonId)
                                .switchIfEmpty(Mono.defer(() -> progressRepository.save(
                                                Progress.builder()
                                                                .userId(userId)
                                                                .courseId(courseId)
                                                                .lessonId(lessonId)
                                                                .completed(true)
                                                                .completedAt(LocalDateTime.now())
                                                                .build())))
                                .flatMap(p -> enrollmentService.checkAndMarkCompletion(userId, courseId)
                                                .thenReturn(p));
        }
}