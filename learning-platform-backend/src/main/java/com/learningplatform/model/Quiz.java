package com.learningplatform.model;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.relational.core.mapping.Table;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Table("quizzes")
public class Quiz {

    @Id
    private Long id;

    private String title;

    private Long courseId;

    private LocalDateTime createdAt;
}
