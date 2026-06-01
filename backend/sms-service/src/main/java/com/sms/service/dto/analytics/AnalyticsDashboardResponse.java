package com.sms.service.dto.analytics;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.Map;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AnalyticsDashboardResponse {
    private long totalStudents;
    private long activeStudents;
    private long totalCourses;
    private long activeEnrollments;
    private double averageGpa;
    private List<Map<String, Object>> enrollmentTrend;
    private List<Map<String, Object>> studentsByDepartment;
    private List<Map<String, Object>> attendancePerCourse;
    private List<Map<String, Object>> gradeDistribution;
}
