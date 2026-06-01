package com.sms.service.dto.attendance;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AttendanceSummaryResponse {
    private Long studentId;
    private String studentName;
    private Long courseId;
    private String courseName;
    private long totalClasses;
    private long present;
    private long absent;
    private long late;
    private long excused;
    private double attendancePercentage;
}
