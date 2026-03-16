package com.learningplatform.controller;

import com.learningplatform.model.Module;
import com.learningplatform.service.ModuleService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

@RestController
@RequestMapping("/api/modules")
@RequiredArgsConstructor
public class ModuleController {

    private final ModuleService moduleService;

    @PostMapping
    @PreAuthorize("hasRole('INSTRUCTOR') or hasRole('ADMIN')")
    public Mono<Module> createModule(@RequestBody Module module) {
        return moduleService.createModule(module);
    }

    @GetMapping("/course/{courseId}")
    public Flux<Module> getModulesByCourse(@PathVariable Long courseId) {
        return moduleService.getModulesByCourse(courseId);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('INSTRUCTOR') or hasRole('ADMIN')")
    public Mono<Void> deleteModule(@PathVariable Long id) {
        return moduleService.deleteModule(id);
    }
}
