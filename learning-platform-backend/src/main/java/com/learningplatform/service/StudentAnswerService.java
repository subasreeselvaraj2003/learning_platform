package com.learningplatform.service;

import com.learningplatform.model.StudentAnswer;
import com.learningplatform.repository.StudentAnswerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

@Service
@RequiredArgsConstructor
public class StudentAnswerService {

    private final StudentAnswerRepository repository;

    public Mono<StudentAnswer> submit(StudentAnswer answer) {
        return repository.save(answer);
    }

    public Flux<StudentAnswer> getAll() {
        return repository.findAll();
    }
}