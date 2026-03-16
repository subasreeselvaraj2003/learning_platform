package com.learningplatform.service;

import com.learningplatform.repository.EnrollmentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Mono;

@Service
@RequiredArgsConstructor
public class CertificateService {

    private final EnrollmentRepository enrollmentRepository;

    public Mono<String> generateCertificate(Long userId, Long courseId) {

        return enrollmentRepository
                .findByStudentIdAndCourseId(userId, courseId)
                .flatMap(enrollment -> {
                    if (!"COMPLETED".equals(enrollment.getStatus())) {
                        return Mono.just("Course not completed yet. Reach 100% progress for a certificate!");
                    }

                    String certificateMessage = "OFFICIAL CERTIFICATE\n\n" +
                            "This certifies that " + userId + " (Explorer)\n" +
                            "has successfully mastered the architectural patterns in\n" +
                            "Course #" + courseId + "\n\n" +
                            "Generated on: " + java.time.LocalDate.now();

                    return Mono.just(certificateMessage);
                })
                .switchIfEmpty(
                        Mono.just("Certificate not found. Ensure you are enrolled."));
    }
}