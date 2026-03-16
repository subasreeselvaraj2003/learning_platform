package com.learningplatform.repository;

import com.learningplatform.model.Module;
import org.springframework.data.repository.reactive.ReactiveCrudRepository;
import reactor.core.publisher.Flux;

public interface ModuleRepository extends ReactiveCrudRepository<Module, Long> {

    Flux<Module> findByCourseId(Long courseId);
}
