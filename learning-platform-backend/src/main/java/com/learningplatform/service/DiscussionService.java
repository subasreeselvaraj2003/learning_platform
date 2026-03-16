package com.learningplatform.service;

import com.learningplatform.model.Discussion;
import com.learningplatform.repository.DiscussionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import com.learningplatform.dto.DiscussionResponseDTO;
import com.learningplatform.repository.UserRepository;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;
import reactor.core.publisher.Sinks;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class DiscussionService {

    private final DiscussionRepository discussionRepository;
    private final UserRepository userRepository;

    // Sink to broadcast DTOs in real-time
    private final Sinks.Many<DiscussionResponseDTO> discussionSink = Sinks.many().multicast().directBestEffort();

    // ✅ Post a message
    public Mono<DiscussionResponseDTO> postMessage(Discussion discussion) {
        discussion.setSentAt(LocalDateTime.now());
        return discussionRepository.save(discussion)
                .flatMap(saved -> userRepository.findById(saved.getUserId())
                        .map(user -> {
                            DiscussionResponseDTO dto = mapToDTO(saved, user.getName());
                            discussionSink.tryEmitNext(dto);
                            return dto;
                        }));
    }

    private DiscussionResponseDTO mapToDTO(Discussion d, String name) {
        return DiscussionResponseDTO.builder()
                .id(d.getId())
                .courseId(d.getCourseId())
                .userId(d.getUserId())
                .userName(name)
                .message(d.getMessage())
                .sentAt(d.getSentAt())
                .build();
    }

    // ✅ Get messages by course
    public Flux<DiscussionResponseDTO> getMessagesByCourse(Long courseId) {
        return discussionRepository.findByCourseIdOrderBySentAtAsc(courseId)
                .flatMap(d -> userRepository.findById(d.getUserId())
                        .map(user -> mapToDTO(d, user.getName()))
                        .defaultIfEmpty(mapToDTO(d, "Unknown User")));
    }

    // ✅ Get the live stream of messages
    public Flux<DiscussionResponseDTO> getMessageStream() {
        return discussionSink.asFlux();
    }
}
