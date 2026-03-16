package com.learningplatform.controller;

import com.learningplatform.model.Lesson;
import com.learningplatform.service.LessonService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

@RestController
@RequestMapping("/api/lessons")
@RequiredArgsConstructor
public class LessonController {

    private final LessonService service;
    private final com.learningplatform.service.FileStorageService fileStorageService;

    @PostMapping
    @PreAuthorize("hasRole('INSTRUCTOR') or hasRole('ADMIN')")
    public Mono<Lesson> create(@RequestBody Lesson lesson) {
        return service.create(lesson);
    }

    @PostMapping("/upload-video")
    @PreAuthorize("hasRole('INSTRUCTOR') or hasRole('ADMIN')")
    public Mono<String> uploadVideo(
            @RequestPart("file") reactor.core.publisher.Mono<org.springframework.http.codec.multipart.FilePart> filePartMono) {
        return filePartMono.flatMap(filePart -> fileStorageService.store(filePart));
    }

    @GetMapping("/videos/{filename:.+}")
    public Mono<org.springframework.core.io.Resource> serveVideo(@PathVariable String filename) {
        return Mono.fromCallable(() -> {
            java.nio.file.Path file = fileStorageService.load(filename);
            return new org.springframework.core.io.FileSystemResource(file);
        });
    }

    @GetMapping
    public Flux<Lesson> getAll() {
        return service.getAll();
    }

    @GetMapping("/course/{courseId}")
    public Flux<Lesson> getByCourse(@PathVariable Long courseId) {
        return service.getByCourse(courseId);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('INSTRUCTOR') or hasRole('ADMIN')")
    public Mono<Void> delete(@PathVariable Long id) {
        return service.delete(id);
    }
}