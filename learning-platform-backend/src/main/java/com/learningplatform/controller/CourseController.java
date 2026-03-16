package com.learningplatform.controller;

import com.learningplatform.dto.CourseRequest;
import com.learningplatform.dto.CourseResponseDTO;
import com.learningplatform.service.CourseService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

@RestController
@RequestMapping("/api/courses")
@RequiredArgsConstructor
public class CourseController {

    private final CourseService courseService;

    @PostMapping
    @PreAuthorize("hasRole('INSTRUCTOR') or hasRole('ADMIN')")
    public Mono<CourseResponseDTO> createCourse(
            @Valid @RequestBody CourseRequest request) {
        return courseService.createCourse(request);
    }

    @GetMapping
    public Flux<CourseResponseDTO> getAllCourses() {
        return courseService.getAllWithInstructors();
    }

    @GetMapping("/{id}")
    public Mono<CourseResponseDTO> getCourseById(@PathVariable Long id) {
        return courseService.getCourseById(id);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('INSTRUCTOR') or hasRole('ADMIN')")
    public Mono<CourseResponseDTO> updateCourse(
            @PathVariable Long id,
            @Valid @RequestBody CourseRequest request) {
        return courseService.updateCourse(id, request);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('INSTRUCTOR') or hasRole('ADMIN')")
    public Mono<Void> deleteCourse(
            @PathVariable Long id,
            @RequestParam Long instructorId) {
        return courseService.deleteCourse(id, instructorId);
    }
}