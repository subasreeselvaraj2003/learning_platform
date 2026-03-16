package com.learningplatform.repository;

import com.learningplatform.model.Notification;
import org.springframework.data.repository.reactive.ReactiveCrudRepository;
import reactor.core.publisher.Flux;

public interface NotificationRepository extends ReactiveCrudRepository<Notification, Long> {
    Flux<Notification> findByUserIdOrderByTimestampDesc(Long userId);
}
