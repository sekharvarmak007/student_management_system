package com.sms.service.dto.attendance;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDate;

@Data
public class AttendanceRequest {
    @NotNull
    private Long studentId;
    @NotNull
    private Long courseId;
    @NotNull
    private LocalDate attendanceDate;
    @NotBlank
    private String status;
    private String remarks;
}
