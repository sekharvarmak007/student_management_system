package com.sms.service.impl;

import com.sms.repository.repository.*;
import com.sms.service.AnalyticsService;
import com.sms.service.dto.analytics.AnalyticsDashboardResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class AnalyticsServiceImpl implements AnalyticsService {

    private final StudentRepository studentRepository;
    private final CourseRepository courseRepository;
    private final EnrollmentRepository enrollmentRepository;
    private final AttendanceRepository attendanceRepository;
    private final GradeRepository gradeRepository;

    @Override
    @Transactional(readOnly = true)
    @Cacheable(value = "analytics", key = "'dashboard'")
    public AnalyticsDashboardResponse getDashboard() {
        long totalStudents = studentRepository.count();
        long activeStudents = studentRepository.countActiveStudents();
        long totalCourses = courseRepository.count();
        long activeEnrollments = enrollmentRepository.countActiveEnrollments();
        Double avgGpa = gradeRepository.getOverallAverageGpa();

        // Enrollment trend (current year by month)
        int year = LocalDate.now().getYear();
        List<Object[]> enrollmentRaw = enrollmentRepository.countEnrollmentsByMonth(year);
        List<Map<String, Object>> enrollmentTrend = new ArrayList<>();
        String[] months = {"Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"};
        for (Object[] row : enrollmentRaw) {
            int monthNum = ((Number) row[0]).intValue();
            enrollmentTrend.add(Map.of(
                "month", months[monthNum - 1],
                "count", ((Number) row[1]).longValue()
            ));
        }

        // Students by department
        List<Object[]> deptRaw = studentRepository.countStudentsByDepartment();
        List<Map<String, Object>> studentsByDept = new ArrayList<>();
        for (Object[] row : deptRaw) {
            studentsByDept.add(Map.of(
                "department", row[0] != null ? row[0] : "Unassigned",
                "count", ((Number) row[1]).longValue()
            ));
        }

        // Attendance per course
        List<Object[]> attRaw = attendanceRepository.getAttendancePercentagePerCourse();
        List<Map<String, Object>> attendancePerCourse = new ArrayList<>();
        for (Object[] row : attRaw) {
            if (row[0] != null && row[1] != null) {
                attendancePerCourse.add(Map.of(
                    "course", row[0],
                    "percentage", Math.round(((Number) row[1]).doubleValue() * 100.0) / 100.0
                ));
            }
        }

        // Overall grade distribution
        List<Map<String, Object>> gradeDistribution = List.of(
            Map.of("grade", "A+/A", "count", 0L),
            Map.of("grade", "B+/B", "count", 0L),
            Map.of("grade", "C+/C", "count", 0L),
            Map.of("grade", "D/F", "count", 0L)
        );

        return AnalyticsDashboardResponse.builder()
            .totalStudents(totalStudents)
            .activeStudents(activeStudents)
            .totalCourses(totalCourses)
            .activeEnrollments(activeEnrollments)
            .averageGpa(avgGpa != null ? Math.round(avgGpa * 100.0) / 100.0 : 0.0)
            .enrollmentTrend(enrollmentTrend)
            .studentsByDepartment(studentsByDept)
            .attendancePerCourse(attendancePerCourse)
            .gradeDistribution(gradeDistribution)
            .build();
    }
}
