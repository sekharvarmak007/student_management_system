package com.sms.service.dto.grade;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class GradeResponse {
    private Long id;
    private Long studentId;
    private String studentName;
    private Long courseId;
    private String courseName;
    private Double marksObtained;
    private Double totalMarks;
    private Double percentage;
    private String gradeLetter;
    private Double gradePoints;
    private String semester;
    private String academicYear;
    private String remarks;
}
