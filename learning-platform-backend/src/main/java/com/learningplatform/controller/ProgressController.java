package com.learningplatform.controller;

import com.learningplatform.model.Progress;
import com.learningplatform.service.ProgressService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Mono;

@RestController
@RequestMapping("/api/progress")
@RequiredArgsConstructor
public class ProgressController {

    private final ProgressService progressService;

    @PostMapping("/{userId}/{courseId}/{lessonId}/complete")
    @PreAuthorize("hasRole('STUDENT') or hasRole('ADMIN')")
    public Mono<Progress> markLessonCompleted(
            @PathVariable Long userId,
            @PathVariable Long courseId,
            @PathVariable Long lessonId) {

        return progressService.markLessonCompleted(userId, courseId, lessonId);
    }
}
