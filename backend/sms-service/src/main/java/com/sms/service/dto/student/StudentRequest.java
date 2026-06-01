package com.sms.service.dto.student;

import jakarta.validation.constraints.*;
import lombok.Data;

import java.time.LocalDate;

@Data
public class StudentRequest {
    @NotBlank @Size(max = 20)
    private String studentId;
    @NotBlank @Size(min = 3, max = 50)
    private String username;
    @NotBlank @Email
    private String email;
    private String password;
    @NotBlank @Size(max = 50)
    private String firstName;
    @NotBlank @Size(max = 50)
    private String lastName;
    private String phone;
    private Long departmentId;
    private LocalDate dateOfBirth;
    private String gender;
    private String address;
    private Integer enrollmentYear;
    private Integer graduationYear;
    private String status;
}
