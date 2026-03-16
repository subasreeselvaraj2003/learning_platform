package com.learningplatform.service;

import com.learningplatform.dto.EnrollmentResponseDTO;
import com.learningplatform.model.Enrollment;
import com.learningplatform.model.Quiz;
import com.learningplatform.model.User;
import com.learningplatform.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

import java.util.List;

@Service
@RequiredArgsConstructor
public class EnrollmentService {

    private final EnrollmentRepository repository;
    private final LessonRepository lessonRepository;
    private final QuizRepository quizRepository;
    private final ProgressRepository progressRepository;
    private final QuizResultRepository quizResultRepository;
    private final UserRepository userRepository;
    private final NotificationService notificationService;

    public Mono<Enrollment> enroll(Enrollment enrollment) {
        enrollment.setCompleted(false);
        enrollment.setStatus("IN_PROGRESS");
        return repository.save(enrollment)
                .flatMap(e -> notificationService.sendNotification(e.getStudentId(),
                        "You have successfully enrolled in course ID: " + e.getCourseId())
                        .thenReturn(e));
    }

    public Flux<Enrollment> getAll() {
        return repository.findAll();
    }

    // Standardized completion logic
    public Mono<Enrollment> markAsCompleted(Long studentId, Long courseId) {

        return repository.findByStudentIdAndCourseId(studentId, courseId)
                .flatMap(enrollment -> {
                    enrollment.setCompleted(true);
                    enrollment.setStatus("COMPLETED");
                    return repository.save(enrollment);
                });
    }

    public Flux<EnrollmentResponseDTO> getByStudent(Long studentId) {
        return repository.findByStudentId(studentId)
                .flatMap(e -> getEnrollmentResponseDTO(e));
    }

    private Mono<EnrollmentResponseDTO> getEnrollmentResponseDTO(Enrollment e) {
        // Gather all necessary info for this enrollment
        Mono<User> userMono = userRepository.findById(e.getStudentId());

        Mono<Long> totalLessons = lessonRepository.countByCourseId(e.getCourseId())
                .defaultIfEmpty(0L);

        Mono<Long> completedLessons = progressRepository
                .countDistinctCompletedLessons(e.getStudentId(), e.getCourseId())
                .defaultIfEmpty(0L);

        Mono<List<Long>> quizIdsMono = quizRepository.findByCourseId(e.getCourseId())
                .map(Quiz::getId)
                .collectList()
                .defaultIfEmpty(List.of());

        return Mono.zip(userMono, totalLessons, completedLessons, quizIdsMono)
                .flatMap(tuple -> {
                    User user = tuple.getT1();
                    long totalL = tuple.getT2();
                    long compL = tuple.getT3();
                    List<Long> quizIds = tuple.getT4();

                    // Now get quiz results based on found IDs
                    Mono<Long> completedQuizzesMono = quizIds.isEmpty() ? Mono.just(0L)
                            : quizResultRepository.countDistinctCompletedQuizzes(e.getStudentId(), quizIds)
                                    .defaultIfEmpty(0L);

                    return completedQuizzesMono.map(compQ -> {
                        long totalQ = quizIds.size();

                        int percent = 0;
                        long totalItems = totalL + totalQ;
                        if (totalItems > 0) {
                            percent = (int) (((compL + compQ) * 100) / totalItems);
                        }
                        if (percent > 100)
                            percent = 100;

                        return EnrollmentResponseDTO.builder()
                                .id(e.getId())
                                .studentId(e.getStudentId())
                                .studentName(user.getName())
                                .email(user.getEmail())
                                .courseId(e.getCourseId())
                                .status(e.getStatus())
                                .completed(e.getCompleted())
                                .enrolledAt(e.getEnrolledAt())
                                .totalLessons(totalL)
                                .completedLessons(compL)
                                .totalQuizzes(totalQ)
                                .completedQuizzes(compQ)
                                .completionPercentage(percent)
                                .build();
                    });
                })
                .onErrorResume(err -> {
                    System.err.println("Error processing enrollment info: " + err.getMessage());
                    return Mono.empty();
                });
    }

    public Flux<EnrollmentResponseDTO> getByCourse(Long courseId) {
        return repository.findByCourseId(courseId)
                .flatMap(e -> getEnrollmentResponseDTO(e));
    }

    public Mono<Void> checkAndMarkCompletion(Long studentId, Long courseId) {
        Mono<Long> totalLessons = lessonRepository.countByCourseId(courseId).defaultIfEmpty(0L);
        Mono<Long> completedLessons = progressRepository.countDistinctCompletedLessons(studentId, courseId)
                .defaultIfEmpty(0L);

        Mono<List<Long>> courseQuizzes = quizRepository.findByCourseId(courseId)
                .map(Quiz::getId).collectList().defaultIfEmpty(List.of());

        return Mono.zip(totalLessons, completedLessons, courseQuizzes)
                .flatMap(tuple -> {
                    Long totalL = tuple.getT1();
                    Long compL = tuple.getT2();
                    List<Long> quizIds = tuple.getT3();

                    if (compL >= totalL) {
                        // If lessons are done, check quizzes
                        if (quizIds.isEmpty()) {
                            return markAsCompleted(studentId, courseId).then();
                        }
                        return quizResultRepository.countDistinctCompletedQuizzes(studentId, quizIds)
                                .flatMap(compQ -> {
                                    if (compQ >= quizIds.size()) {
                                        return markAsCompleted(studentId, courseId).then();
                                    }
                                    return Mono.empty();
                                });
                    }
                    return Mono.empty();
                });
    }
}