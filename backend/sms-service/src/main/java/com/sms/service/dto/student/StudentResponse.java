package com.sms.service.dto.student;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class StudentResponse {
    private Long id;
    private String studentId;
    private Long userId;
    private String username;
    private String email;
    private String firstName;
    private String lastName;
    private String phone;
    private String profilePhotoUrl;
    private Long departmentId;
    private String departmentName;
    private LocalDate dateOfBirth;
    private String gender;
    private String address;
    private Integer enrollmentYear;
    private Integer graduationYear;
    private String status;
    private Double gpa;
    private LocalDateTime createdAt;
}
