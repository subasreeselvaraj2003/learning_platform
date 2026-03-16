package com.learningplatform.controller;

import com.learningplatform.dto.InstructorApplicationRequest;
import com.learningplatform.dto.InstructorApplicationResponse;
import com.learningplatform.service.InstructorApplicationService;
import com.learningplatform.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

import java.security.Principal;

@RestController
@RequestMapping("/api/instructor-applications")
@RequiredArgsConstructor
public class InstructorApplicationController {

    private final InstructorApplicationService applicationService;
    private final UserRepository userRepository;

    @PostMapping("/apply")
    @PreAuthorize("hasRole('STUDENT')")
    public Mono<InstructorApplicationResponse> apply(
            @AuthenticationPrincipal Principal principal,
            @RequestBody InstructorApplicationRequest request) {
        return userRepository.findByEmail(principal.getName())
                .flatMap(user -> applicationService.apply(user.getId(), request));
    }

    @GetMapping("/pending")
    @PreAuthorize("hasRole('ADMIN')")
    public Flux<InstructorApplicationResponse> getPending() {
        return applicationService.getApplicationsByStatus("PENDING");
    }

    @PostMapping("/{id}/approve")
    @PreAuthorize("hasRole('ADMIN')")
    public Mono<InstructorApplicationResponse> approve(@PathVariable Long id) {
        return applicationService.approve(id);
    }

    @PostMapping("/{id}/reject")
    @PreAuthorize("hasRole('ADMIN')")
    public Mono<InstructorApplicationResponse> reject(
            @PathVariable Long id,
            @RequestParam String reason) {
        return applicationService.reject(id, reason);
    }
}
