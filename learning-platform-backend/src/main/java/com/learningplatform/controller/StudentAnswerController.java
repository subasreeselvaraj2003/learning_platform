package com.learningplatform.controller;

import com.learningplatform.model.StudentAnswer;
import com.learningplatform.service.StudentAnswerService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

@RestController
@RequestMapping("/api/student-answers")
@RequiredArgsConstructor
public class StudentAnswerController {

    private final StudentAnswerService service;

    @PostMapping
    @PreAuthorize("hasRole('STUDENT') or hasRole('ADMIN')")
    public Mono<StudentAnswer> submit(@RequestBody StudentAnswer answer) {
        return service.submit(answer);
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public Flux<StudentAnswer> getAll() {
        return service.getAll();
    }
}