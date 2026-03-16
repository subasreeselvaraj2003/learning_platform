package com.learningplatform.service;

import com.learningplatform.model.Notification;
import com.learningplatform.repository.NotificationRepository;
import com.learningplatform.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;
import reactor.core.publisher.Sinks;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class NotificationService {

    private final NotificationRepository notificationRepository;
    private final UserRepository userRepository;

    // Sink to broadcast notifications to specific users
    private final Sinks.Many<Notification> sink = Sinks.many().multicast().directBestEffort();

    public Mono<Void> sendNotification(Long userId, String message) {
        Notification notification = Notification.builder()
                .userId(userId)
                .message(message)
                .isRead(false)
                .timestamp(LocalDateTime.now())
                .build();

        return notificationRepository.save(notification)
                .doOnNext(sink::tryEmitNext)
                .then();
    }

    public Flux<Void> notifyAllStudents(String message) {
        return userRepository.findAll()
                .flatMap(user -> sendNotification(user.getId(), message));
    }

    public Mono<Void> markAsRead(Long notificationId) {
        return notificationRepository.findById(notificationId)
                .flatMap(n -> {
                    n.setIsRead(true);
                    return notificationRepository.save(n);
                })
                .then();
    }

    public Mono<Void> markAllAsRead(Long userId) {
        return notificationRepository.findByUserIdOrderByTimestampDesc(userId)
                .filter(n -> !n.getIsRead())
                .flatMap(n -> {
                    n.setIsRead(true);
                    return notificationRepository.save(n);
                })
                .then();
    }

    public Flux<Notification> getNotificationStream(Long userId) {
        return sink.asFlux()
                .filter(notification -> notification.getUserId().equals(userId));
    }

    public Flux<Notification> getNotificationHistory(Long userId) {
        return notificationRepository.findByUserIdOrderByTimestampDesc(userId);
    }
}
