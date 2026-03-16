package com.learningplatform.model;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.relational.core.mapping.Table;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Table("discussions")
public class Discussion {

    @Id
    private Long id;

    private Long courseId;
    private Long userId;
    private String message;
    private LocalDateTime sentAt;
}
