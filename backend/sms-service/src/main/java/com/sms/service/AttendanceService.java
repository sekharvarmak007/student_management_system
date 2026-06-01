package com.sms.service;

import com.sms.service.dto.attendance.AttendanceRequest;
import com.sms.service.dto.attendance.AttendanceResponse;
import com.sms.service.dto.attendance.AttendanceSummaryResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.time.LocalDate;
import java.util.List;

public interface AttendanceService {
    AttendanceResponse mark(AttendanceRequest request, String markedByUsername);
    List<AttendanceResponse> markBulk(List<AttendanceRequest> requests, String markedByUsername);
    Page<AttendanceResponse> getByCourseAndDate(Long courseId, LocalDate date, Pageable pageable);
    List<AttendanceResponse> getByStudentAndCourse(Long studentId, Long courseId);
    AttendanceSummaryResponse getSummary(Long studentId, Long courseId);
}
