package com.learningplatform.service;

import com.learningplatform.model.Lesson;
import com.learningplatform.repository.EnrollmentRepository;
import com.learningplatform.repository.LessonRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

@Service
@RequiredArgsConstructor
public class LessonService {

    private final LessonRepository repository;
    private final NotificationService notificationService;
    private final EnrollmentRepository enrollmentRepository;

    public Mono<Lesson> create(Lesson lesson) {
        return repository.save(lesson)
                .flatMap(saved -> {
                    // Notify students enrolled in this course (Best effort)
                    return enrollmentRepository.findByCourseId(saved.getCourseId())
                            .flatMap(enrollment -> notificationService.sendNotification(
                                    enrollment.getStudentId(),
                                    "New Lesson Published: " + saved.getTitle()
                            ))
                            .onErrorResume(e -> {
                                System.err.println("Failed to send lesson notification: " + e.getMessage());
                                return Mono.empty();
                            })
                            .then(Mono.just(saved));
                });
    }

    public Flux<Lesson> getByCourse(Long courseId) {
        return repository.findByCourseId(courseId);
    }

    public Flux<Lesson> getAll() {
        return repository.findAll();
    }

    public Mono<Void> delete(Long id) {
        return repository.deleteById(id);
    }
}