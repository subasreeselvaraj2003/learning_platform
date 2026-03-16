package com.learningplatform.model;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.relational.core.mapping.Table;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Table("quiz_results")
public class QuizResult {

    @Id
    private Long id;

    private Long quizId;

    private Long studentId;

    private Integer score;

    private Integer totalQuestions;

    private LocalDateTime submittedAt;
}