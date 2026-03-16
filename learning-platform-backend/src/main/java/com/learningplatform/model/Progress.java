package com.learningplatform.model;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.relational.core.mapping.Table;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Table("progress")
public class Progress {

    @Id
    private Long id;

    private Long userId;
    private Long courseId;
    private Long lessonId;

    private Boolean completed;

    private LocalDateTime completedAt;
}