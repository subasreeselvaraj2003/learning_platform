package com.learningplatform.repository;

import com.learningplatform.model.Discussion;
import org.springframework.data.repository.reactive.ReactiveCrudRepository;
import reactor.core.publisher.Flux;

public interface DiscussionRepository extends ReactiveCrudRepository<Discussion, Long> {

    Flux<Discussion> findByCourseIdOrderBySentAtAsc(Long courseId);
}
