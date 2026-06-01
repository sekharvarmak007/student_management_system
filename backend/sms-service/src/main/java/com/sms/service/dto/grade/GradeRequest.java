package com.sms.service.dto.grade;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class GradeRequest {
    @NotNull
    private Long studentId;
    @NotNull
    private Long courseId;
    @NotNull
    private Long enrollmentId;
    @NotNull
    private Double marksObtained;
    @NotNull
    private Double totalMarks;
    private String semester;
    private String academicYear;
    private String remarks;
}
