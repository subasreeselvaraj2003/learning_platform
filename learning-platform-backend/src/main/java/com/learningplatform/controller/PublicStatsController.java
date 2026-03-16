package com.learningplatform.controller;

import com.learningplatform.dto.DashboardResponse;
import com.learningplatform.service.AdminService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import reactor.core.publisher.Mono;

@RestController
@RequestMapping("/api/stats")
@RequiredArgsConstructor
public class PublicStatsController {

    private final AdminService adminService;

    @GetMapping("/platform")
    public Mono<DashboardResponse> getPublicStats() {
        return adminService.getDashboardStats();
    }
}
