package com.learningplatform.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class DashboardResponse {

    private Long totalUsers;
    private Long totalCourses;
    private Long totalEnrollments;
    private Long totalStudents;
    private Long instructorCount;
}