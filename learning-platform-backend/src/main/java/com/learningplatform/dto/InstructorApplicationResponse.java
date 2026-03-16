package com.learningplatform.dto;

import lombok.Builder;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Builder
public class InstructorApplicationResponse {
    private Long id;
    private Long userId;
    private String userName;
    private String userEmail;
    private String bio;
    private String status;
    private String rejectionReason;
    private LocalDateTime createdAt;
    private LocalDateTime processedAt;
}
