package com.learningplatform.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class EnrollmentResponseDTO {
    private Long id;
    private Long studentId;
    private String studentName;
    private String email;
    private Long courseId;
    private String status;
    private Boolean completed;
    private LocalDateTime enrolledAt;

    // Progress Metrics
    private long completedLessons;
    private long totalLessons;
    private long completedQuizzes;
    private long totalQuizzes;
    private int completionPercentage;
}
