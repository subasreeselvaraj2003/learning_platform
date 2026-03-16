package com.learningplatform.config;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.learningplatform.model.Discussion;
import com.learningplatform.service.DiscussionService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.socket.WebSocketHandler;
import org.springframework.web.reactive.socket.WebSocketMessage;
import org.springframework.web.reactive.socket.WebSocketSession;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

import java.net.URI;
import java.util.Map;
import java.util.stream.Collectors;
import java.util.stream.Stream;

@Component
@RequiredArgsConstructor
@Slf4j
public class DiscussionWebSocketHandler implements WebSocketHandler {

    private final DiscussionService discussionService;
    private final ObjectMapper objectMapper;

    @Override
    public Mono<Void> handle(WebSocketSession session) {
        // Extract courseId from query params: /ws/discussion?courseId=1
        Long courseId = getCourseId(session);
        if (courseId == null) {
            return session.close();
        }

        // 1. Handle incoming messages from the client
        Mono<Void> input = session.receive()
                .map(WebSocketMessage::getPayloadAsText)
                .flatMap(payload -> {
                    try {
                        Discussion discussion = objectMapper.readValue(payload, Discussion.class);
                        discussion.setCourseId(courseId); // Ensure courseId is correct
                        return discussionService.postMessage(discussion);
                    } catch (Exception e) {
                        log.error("Error parsing WebSocket message: {}", e.getMessage());
                        return Mono.empty();
                    }
                })
                .then();

        // 2. Handle outgoing messages to the client (filtering by courseId)
        Flux<WebSocketMessage> output = discussionService.getMessageStream()
                .filter(discussion -> discussion.getCourseId().equals(courseId))
                .map(discussion -> {
                    try {
                        String json = objectMapper.writeValueAsString(discussion);
                        return session.textMessage(json);
                    } catch (Exception e) {
                        log.error("Error serializing discussion message: {}", e.getMessage());
                        return session.textMessage("Error processing message");
                    }
                });

        return Mono.zip(input, session.send(output)).then();
    }

    private Long getCourseId(WebSocketSession session) {
        try {
            URI uri = session.getHandshakeInfo().getUri();
            String query = uri.getQuery();
            if (query != null) {
                Map<String, String> queryMap = Stream.of(query.split("&"))
                        .map(s -> s.split("="))
                        .collect(Collectors.toMap(s -> s[0], s -> s[1]));
                return Long.parseLong(queryMap.get("courseId"));
            }
        } catch (Exception e) {
            log.error("Invalid courseId in WebSocket handshake: {}", e.getMessage());
        }
        return null;
    }
}
