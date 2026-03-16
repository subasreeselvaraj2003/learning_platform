package com.learningplatform.controller;

import com.learningplatform.dto.EnrollmentResponseDTO;
import com.learningplatform.model.Enrollment;
import com.learningplatform.service.EnrollmentService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

@RestController
@RequestMapping("/api/enrollments")
@RequiredArgsConstructor
public class EnrollmentController {

    private final EnrollmentService service;

    @PostMapping
    @PreAuthorize("hasRole('STUDENT') or hasRole('ADMIN')")
    public Mono<Enrollment> enroll(@RequestBody Enrollment enrollment) {
        return service.enroll(enrollment);
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public Flux<Enrollment> getAll() {
        return service.getAll();
    }
    @GetMapping("/course/{courseId}")
    @PreAuthorize("hasAnyRole('INSTRUCTOR','ADMIN')")
    public Flux<EnrollmentResponseDTO> getByCourse(@PathVariable Long courseId) {
        return service.getByCourse(courseId);
    }

}