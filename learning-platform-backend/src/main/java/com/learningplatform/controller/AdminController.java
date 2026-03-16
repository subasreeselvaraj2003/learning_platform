package com.learningplatform.controller;

import com.learningplatform.dto.DashboardResponse;
import com.learningplatform.dto.StudentProgressResponse;
import com.learningplatform.model.User;
import com.learningplatform.repository.ModuleRepository;
import com.learningplatform.repository.LessonRepository;
import com.learningplatform.repository.QuizRepository;
import com.learningplatform.service.AdminService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final AdminService adminService;
    private final ModuleRepository moduleRepository;
    private final LessonRepository lessonRepository;
    private final QuizRepository quizRepository;

    // ===============================
    // Test API
    // ===============================
    @GetMapping("/test")
    public Mono<String> adminTest() {
        return Mono.just("Admin access successful");
    }

    // ===============================
    // Dashboard Statistics
    // ===============================
    @GetMapping("/dashboard")
    public Mono<DashboardResponse> getDashboard() {
        return adminService.getDashboardStats();
    }

    // ===============================
    // Users
    // ===============================
    @GetMapping("/users")
    public Flux<User> getAllUsers() {
        return adminService.getAllUsers();
    }

    @PostMapping("/users")
    public Mono<User> createUser(
            @jakarta.validation.Valid @RequestBody com.learningplatform.dto.AdminUserCreateRequest request) {
        return adminService.createUser(request);
    }

    @DeleteMapping("/users/{id}")
    public Mono<Void> deleteUser(@PathVariable Long id) {
        return adminService.deleteUser(id);
    }

    // ===============================
    // Courses
    // ===============================
    @DeleteMapping("/courses/{id}")
    public Mono<Void> deleteCourse(@PathVariable Long id) {
        return adminService.deleteCourse(id);
    }

    // ===============================
    // Modules
    // ===============================
    @DeleteMapping("/modules/{id}")
    public Mono<Void> deleteModule(@PathVariable Long id) {
        return moduleRepository.deleteById(id);
    }

    // ===============================
    // Lessons
    // ===============================
    @DeleteMapping("/lessons/{id}")
    public Mono<Void> deleteLesson(@PathVariable Long id) {
        return lessonRepository.deleteById(id);
    }

    // ===============================
    // Quizzes
    // ===============================
    @DeleteMapping("/quizzes/{id}")
    public Mono<Void> deleteQuiz(@PathVariable Long id) {
        return quizRepository.deleteById(id);
    }

    // ===============================
    // Course Progress
    // ===============================
    @GetMapping("/progress/{courseId}")
    public Flux<StudentProgressResponse> getCourseProgress(
            @PathVariable Long courseId) {
        return adminService.getCourseProgress(courseId);
    }
}