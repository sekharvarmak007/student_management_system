package com.sms.api.controller;

import com.sms.service.AttendanceService;
import com.sms.service.dto.attendance.*;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/v1/attendance")
@RequiredArgsConstructor
@Tag(name = "Attendance", description = "Mark and view attendance")
public class AttendanceController {

    private final AttendanceService attendanceService;

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'TEACHER')")
    @Operation(summary = "Mark attendance for one student")
    public ResponseEntity<AttendanceResponse> mark(
            @Valid @RequestBody AttendanceRequest request,
            Authentication auth) {
        return ResponseEntity.ok(attendanceService.mark(request, auth.getName()));
    }

    @PostMapping("/bulk")
    @PreAuthorize("hasAnyRole('ADMIN', 'TEACHER')")
    @Operation(summary = "Mark attendance for multiple students at once")
    public ResponseEntity<List<AttendanceResponse>> markBulk(
            @RequestBody List<@Valid AttendanceRequest> requests,
            Authentication auth) {
        return ResponseEntity.ok(attendanceService.markBulk(requests, auth.getName()));
    }

    @GetMapping("/course/{courseId}")
    @Operation(summary = "Get attendance for a course on a specific date")
    public ResponseEntity<Page<AttendanceResponse>> getByCourseAndDate(
            @PathVariable Long courseId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date,
            @PageableDefault(size = 50) Pageable pageable) {
        return ResponseEntity.ok(attendanceService.getByCourseAndDate(courseId, date, pageable));
    }

    @GetMapping("/student/{studentId}/course/{courseId}")
    @Operation(summary = "Get all attendance for a student in a course")
    public ResponseEntity<List<AttendanceResponse>> getByStudentAndCourse(
            @PathVariable Long studentId,
            @PathVariable Long courseId) {
        return ResponseEntity.ok(attendanceService.getByStudentAndCourse(studentId, courseId));
    }

    @GetMapping("/summary/student/{studentId}/course/{courseId}")
    @Operation(summary = "Get attendance summary and percentage for student in course")
    public ResponseEntity<AttendanceSummaryResponse> getSummary(
            @PathVariable Long studentId,
            @PathVariable Long courseId) {
        return ResponseEntity.ok(attendanceService.getSummary(studentId, courseId));
    }
}
