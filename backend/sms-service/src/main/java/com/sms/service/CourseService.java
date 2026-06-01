package com.sms.service;

import com.sms.service.dto.course.CourseRequest;
import com.sms.service.dto.course.CourseResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface CourseService {
    CourseResponse create(CourseRequest request);
    CourseResponse getById(Long id);
    Page<CourseResponse> getAll(String search, Long departmentId, String status, Pageable pageable);
    CourseResponse update(Long id, CourseRequest request);
    void delete(Long id);
    CourseResponse assignTeacher(Long courseId, Long teacherId);
}
