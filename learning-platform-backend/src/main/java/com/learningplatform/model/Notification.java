package com.learningplatform.model;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.relational.core.mapping.Table;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Table("notifications")
public class Notification {
    @Id
    private Long id;
    private Long userId;
    private String message;

    @Builder.Default
    @org.springframework.data.relational.core.mapping.Column("is_read")
    private Boolean isRead = false;

    private LocalDateTime timestamp;
}
