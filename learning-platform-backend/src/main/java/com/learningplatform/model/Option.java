package com.learningplatform.model;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.relational.core.mapping.Table;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Table("options")
public class Option {

    @Id
    private Long id;

    private Long questionId;

    private String optionText;

    private Boolean isCorrect;
}
