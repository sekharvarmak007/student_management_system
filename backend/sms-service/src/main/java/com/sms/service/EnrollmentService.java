package com.sms.service;

import com.sms.service.dto.enrollment.EnrollmentRequest;
import com.sms.service.dto.enrollment.EnrollmentResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface EnrollmentService {
    EnrollmentResponse enroll(EnrollmentRequest request);
    EnrollmentResponse drop(Long enrollmentId);
    Page<EnrollmentResponse> getByStudent(Long studentId, Pageable pageable);
    Page<EnrollmentResponse> getByCourse(Long courseId, Pageable pageable);
    EnrollmentResponse getById(Long id);
}
