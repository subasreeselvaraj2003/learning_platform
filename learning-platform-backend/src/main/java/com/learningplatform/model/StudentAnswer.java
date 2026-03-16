package com.learningplatform.model;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.relational.core.mapping.Table;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Table("student_answers")
public class StudentAnswer {

    @Id
    private Long id;

    private Long studentId;

    private Long questionId;

    private Long selectedOptionId;
}
