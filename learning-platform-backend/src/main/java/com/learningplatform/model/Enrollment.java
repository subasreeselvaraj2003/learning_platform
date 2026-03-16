package com.learningplatform.model;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.relational.core.mapping.Table;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Table("enrollments")
public class Enrollment {

    @Id
    private Long id;

    private Long studentId;
    private Long courseId;

    private String status; // IN_PROGRESS / COMPLETED
    private Boolean completed;

    private LocalDateTime enrolledAt;
}