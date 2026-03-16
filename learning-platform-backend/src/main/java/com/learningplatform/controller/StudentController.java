package com.learningplatform.controller;


import com.learningplatform.service.EnrollmentService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

@RestController
@RequestMapping("/api/student")
@RequiredArgsConstructor
public class StudentController {

    private final EnrollmentService enrollmentService;

    @GetMapping("/test")
    public Mono<String> studentTest() {
        return Mono.just("Student access successful");
    }

    // GET /api/student/enrollments?studentId=9
    @GetMapping("/enrollments")
    @PreAuthorize("hasRole('STUDENT') or hasRole('ADMIN')")
    public Flux<com.learningplatform.dto.EnrollmentResponseDTO> getMyEnrollments(@RequestParam Long studentId) {
        // Return rich enrollment detail including progress percentage
        return enrollmentService.getByStudent(studentId);
    }
}
