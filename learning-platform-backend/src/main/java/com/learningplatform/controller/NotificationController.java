package com.learningplatform.controller;

import com.learningplatform.model.Notification;
import com.learningplatform.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

@RestController
@RequestMapping("/api/notifications")
@RequiredArgsConstructor
public class NotificationController {

    private final NotificationService notificationService;

    @GetMapping(value = "/stream", produces = MediaType.TEXT_EVENT_STREAM_VALUE)
    public Flux<Notification> streamNotifications(@RequestParam Long userId) {
        return notificationService.getNotificationStream(userId);
    }

    @GetMapping
    public Flux<Notification> getHistory(@RequestParam Long userId) {
        return notificationService.getNotificationHistory(userId);
    }

    @org.springframework.web.bind.annotation.PatchMapping("/{id}/read")
    public Mono<Void> markAsRead(@org.springframework.web.bind.annotation.PathVariable Long id) {
        return notificationService.markAsRead(id);
    }

    @org.springframework.web.bind.annotation.PatchMapping("/read-all")
    public Mono<Void> markAllAsRead(@RequestParam Long userId) {
        return notificationService.markAllAsRead(userId);
    }
}
