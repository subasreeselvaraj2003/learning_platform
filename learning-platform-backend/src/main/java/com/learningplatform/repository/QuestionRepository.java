package com.learningplatform.repository;

import com.learningplatform.model.Question;
import org.springframework.data.repository.reactive.ReactiveCrudRepository;
import reactor.core.publisher.Flux;

public interface QuestionRepository extends ReactiveCrudRepository<Question, Long> {

    Flux<Question> findByQuizId(Long quizId);
}
