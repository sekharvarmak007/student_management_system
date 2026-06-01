package com.sms.service.dto.course;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class CourseRequest {
    @NotBlank @Size(max = 20)
    private String code;
    @NotBlank @Size(max = 100)
    private String name;
    private String description;
    @NotNull @Min(1) @Max(6)
    private Integer creditHours;
    private Long departmentId;
    private Long teacherId;
    @Min(1)
    private Integer maxStudents;
    private String syllabusUrl;
    private String semester;
    private String academicYear;
    private String status;
}
