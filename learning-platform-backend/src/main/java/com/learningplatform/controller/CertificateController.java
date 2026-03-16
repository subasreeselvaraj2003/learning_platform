package com.learningplatform.controller;

import com.learningplatform.service.CertificateService;
import org.springframework.security.access.prepost.PreAuthorize;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Mono;

@RestController
@RequestMapping("/api/certificates")
@RequiredArgsConstructor
public class CertificateController {

    private final CertificateService certificateService;

    @GetMapping
    @PreAuthorize("hasRole('STUDENT') or hasRole('ADMIN')")
    public Mono<String> getCertificate(
            @RequestParam Long studentId,
            @RequestParam Long courseId) {

        return certificateService.generateCertificate(studentId, courseId);
    }
}
