package com.learningplatform.model;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.relational.core.mapping.Table;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Table("lessons")
public class Lesson {

    @Id
    private Long id;

    private String title;
    private String content;
    private String videoUrl;
    private Long courseId;
    private Long moduleId;
}
