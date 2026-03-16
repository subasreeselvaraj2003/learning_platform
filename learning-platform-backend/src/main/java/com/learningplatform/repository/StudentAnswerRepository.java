package com.learningplatform.repository;

import com.learningplatform.model.StudentAnswer;
import org.springframework.data.repository.reactive.ReactiveCrudRepository;
import reactor.core.publisher.Flux;

public interface StudentAnswerRepository
        extends ReactiveCrudRepository<StudentAnswer, Long> {

    Flux<StudentAnswer> findByStudentId(Long studentId);
}