package com.learningplatform.service;

import com.learningplatform.model.Module;
import com.learningplatform.repository.EnrollmentRepository;
import com.learningplatform.repository.ModuleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

@Service
@RequiredArgsConstructor
public class ModuleService {

    private final ModuleRepository moduleRepository;
    private final NotificationService notificationService;
    private final EnrollmentRepository enrollmentRepository;

    // Create module
    public Mono<Module> createModule(Module module) {
        return moduleRepository.save(module)
                .flatMap(saved -> {
                    // Notify students enrolled in this course (Best effort)
                    return enrollmentRepository.findByCourseId(saved.getCourseId())
                            .flatMap(enrollment -> notificationService.sendNotification(
                                    enrollment.getStudentId(),
                                    "New Module Added: " + saved.getTitle()
                            ))
                            .onErrorResume(e -> {
                                System.err.println("Failed to send notification: " + e.getMessage());
                                return Mono.empty();
                            })
                            .then(Mono.just(saved));
                });
    }

    // Get modules by course
    public Flux<Module> getModulesByCourse(Long courseId) {
        return moduleRepository.findByCourseId(courseId);
    }

    // Delete module
    public Mono<Void> deleteModule(Long id) {
        return moduleRepository.deleteById(id);
    }
}
