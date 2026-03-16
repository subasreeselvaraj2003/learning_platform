package com.learningplatform.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DiscussionResponseDTO {
    private Long id;
    private Long courseId;
    private Long userId;
    private String userName;
    private String message;
    private LocalDateTime sentAt;
}
