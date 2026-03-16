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
public class CourseResponseDTO {

    private Long id;
    private String title;
    private String description;
    private Long instructorId;
    private String instructorName;
    private Long firstLessonId;
    private int lessonCount;
    private boolean hasQuiz;
    private LocalDateTime createdAt;
}
