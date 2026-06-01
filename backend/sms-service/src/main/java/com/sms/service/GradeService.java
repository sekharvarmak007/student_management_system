package com.sms.service;

import com.sms.service.dto.grade.GradeRequest;
import com.sms.service.dto.grade.GradeResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface GradeService {
    GradeResponse enterGrade(GradeRequest request, String enteredByUsername);
    GradeResponse updateGrade(Long id, GradeRequest request);
    GradeResponse getById(Long id);
    List<GradeResponse> getByStudent(Long studentId);
    Page<GradeResponse> getByCourse(Long courseId, Pageable pageable);
    Double calculateGpa(Long studentId);
}
