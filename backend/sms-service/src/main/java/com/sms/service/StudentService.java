package com.sms.service;

import com.sms.service.dto.student.StudentRequest;
import com.sms.service.dto.student.StudentResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.web.multipart.MultipartFile;

public interface StudentService {
    StudentResponse create(StudentRequest request);
    StudentResponse getById(Long id);
    StudentResponse getByStudentId(String studentId);
    Page<StudentResponse> getAll(String search, Long departmentId, String status, Pageable pageable);
    StudentResponse update(Long id, StudentRequest request);
    void delete(Long id);
    StudentResponse uploadPhoto(Long id, MultipartFile photo);
    void updateGpa(Long studentId);
}
