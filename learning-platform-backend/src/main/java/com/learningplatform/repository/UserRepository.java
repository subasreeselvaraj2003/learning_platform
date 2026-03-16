package com.learningplatform.repository;

import com.learningplatform.model.User;
import org.springframework.data.repository.reactive.ReactiveCrudRepository;

import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

public interface UserRepository extends ReactiveCrudRepository<User, Long> {
    Mono<User> findByEmail(String email);

    Flux<User> findByRoleId(Long roleId);

    Mono<Long> countByRoleId(Long roleId);  

}
