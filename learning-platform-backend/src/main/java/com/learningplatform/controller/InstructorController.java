package com.learningplatform.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import reactor.core.publisher.Mono;

import com.learningplatform.repository.CourseRepository;

import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Flux;


@RestController
@RequestMapping("/api/instructor")
@RequiredArgsConstructor
public class InstructorController {

    private final CourseRepository courseRepository;
    

    @GetMapping("/test")
    public Mono<String> instructorTest() {
        return Mono.just("Instructor access successful");
    }

    @GetMapping("/courses")
    @PreAuthorize("hasRole('INSTRUCTOR')")
    public Flux<com.learningplatform.model.Course> getMyCourses(@RequestParam Long instructorId) {
        return courseRepository.findAllByInstructorId(instructorId);
    }
}