package com.learningplatform.repository;

import com.learningplatform.model.Option;
import org.springframework.data.repository.reactive.ReactiveCrudRepository;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

public interface OptionRepository extends ReactiveCrudRepository<Option, Long> {

    Flux<Option> findByQuestionId(Long questionId);

    Mono<Option> findByIdAndIsCorrectTrue(Long id);
}
