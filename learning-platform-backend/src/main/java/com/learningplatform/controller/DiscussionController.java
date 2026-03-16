package com.learningplatform.controller;

import com.learningplatform.dto.DiscussionResponseDTO;
import com.learningplatform.model.Discussion;
import com.learningplatform.service.DiscussionService;
import org.springframework.security.access.prepost.PreAuthorize;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

@RestController
@RequestMapping("/api/discussions")
@RequiredArgsConstructor
public class DiscussionController {

    private final DiscussionService discussionService;

    // ✅ Post message
    @PostMapping
    @PreAuthorize("hasAnyRole('STUDENT', 'INSTRUCTOR', 'ADMIN')")
    public Mono<DiscussionResponseDTO> postMessage(@RequestBody Discussion discussion) {
        return discussionService.postMessage(discussion);
    }

    // ✅ Get messages for a course
    @GetMapping("/course/{courseId}")
    public Flux<DiscussionResponseDTO> getMessages(@PathVariable Long courseId) {
        return discussionService.getMessagesByCourse(courseId);
    }
}
