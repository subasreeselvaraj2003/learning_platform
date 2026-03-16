package com.learningplatform.model;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.relational.core.mapping.Table;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Table("questions")
public class Question {

    @Id
    private Long id;

    private Long quizId;

    private String questionText;
}
