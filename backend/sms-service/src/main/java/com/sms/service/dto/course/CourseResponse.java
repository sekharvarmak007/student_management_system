package com.sms.service.dto.course;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CourseResponse {
    private Long id;
    private String code;
    private String name;
    private String description;
    private Integer creditHours;
    private Long departmentId;
    private String departmentName;
    private Long teacherId;
    private String teacherName;
    private Integer maxStudents;
    private long enrolledCount;
    private String syllabusUrl;
    private String status;
    private String semester;
    private String academicYear;
    private LocalDateTime createdAt;
}
