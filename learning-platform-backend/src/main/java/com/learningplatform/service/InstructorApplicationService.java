package com.learningplatform.service;

import com.learningplatform.dto.InstructorApplicationRequest;
import com.learningplatform.dto.InstructorApplicationResponse;
import com.learningplatform.model.InstructorApplication;
import com.learningplatform.repository.InstructorApplicationRepository;
import com.learningplatform.repository.RoleRepository;
import com.learningplatform.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class InstructorApplicationService {

    private final InstructorApplicationRepository applicationRepository;
    private final UserRepository userRepository;
    private final RoleRepository roleRepository;

    public Mono<InstructorApplicationResponse> apply(Long userId, InstructorApplicationRequest request) {
        return applicationRepository.findByUserId(userId)
                .flatMap(existing -> Mono
                        .<InstructorApplication>error(new RuntimeException("Application already exists")))
                .switchIfEmpty(Mono.defer(() -> {
                    InstructorApplication application = InstructorApplication.builder()
                            .userId(userId)
                            .bio(request.getBio())
                            .status("PENDING")
                            .createdAt(LocalDateTime.now())
                            .build();
                    return applicationRepository.save(application);
                }))
                .flatMap(this::mapToResponse);
    }

    public Flux<InstructorApplicationResponse> getApplicationsByStatus(String status) {
        return applicationRepository.findByStatus(status)
                .flatMap(this::mapToResponse);
    }

    public Mono<InstructorApplicationResponse> approve(Long applicationId) {
        return applicationRepository.findById(applicationId)
                .flatMap(application -> {
                    if (!"PENDING".equals(application.getStatus())) {
                        return Mono.error(new RuntimeException("Only pending applications can be approved"));
                    }
                    return roleRepository.findByName("INSTRUCTOR")
                            .flatMap(role -> userRepository.findById(application.getUserId())
                                    .flatMap(user -> {
                                        user.setRoleId(role.getId());
                                        return userRepository.save(user);
                                    }))
                            .then(Mono.defer(() -> {
                                application.setStatus("APPROVED");
                                application.setProcessedAt(LocalDateTime.now());
                                return applicationRepository.save(application);
                            }));
                })
                .flatMap(this::mapToResponse);
    }

    public Mono<InstructorApplicationResponse> reject(Long applicationId, String reason) {
        return applicationRepository.findById(applicationId)
                .flatMap(application -> {
                    if (!"PENDING".equals(application.getStatus())) {
                        return Mono.error(new RuntimeException("Only pending applications can be rejected"));
                    }
                    application.setStatus("REJECTED");
                    application.setRejectionReason(reason);
                    application.setProcessedAt(LocalDateTime.now());
                    return applicationRepository.save(application);
                })
                .flatMap(this::mapToResponse);
    }

    private Mono<InstructorApplicationResponse> mapToResponse(InstructorApplication application) {
        return userRepository.findById(application.getUserId())
                .map(user -> InstructorApplicationResponse.builder()
                        .id(application.getId())
                        .userId(application.getUserId())
                        .userName(user.getName())
                        .userEmail(user.getEmail())
                        .bio(application.getBio())
                        .status(application.getStatus())
                        .rejectionReason(application.getRejectionReason())
                        .createdAt(application.getCreatedAt())
                        .processedAt(application.getProcessedAt())
                        .build());
    }
}
