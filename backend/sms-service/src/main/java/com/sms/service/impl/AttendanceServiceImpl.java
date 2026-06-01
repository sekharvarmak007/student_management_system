package com.sms.service.impl;

import com.sms.repository.entity.*;
import com.sms.repository.repository.*;
import com.sms.service.AttendanceService;
import com.sms.service.dto.attendance.*;
import com.sms.service.exception.ResourceNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AttendanceServiceImpl implements AttendanceService {

    private final AttendanceRepository attendanceRepository;
    private final StudentRepository studentRepository;
    private final CourseRepository courseRepository;
    private final UserRepository userRepository;

    @Override
    @Transactional
    public AttendanceResponse mark(AttendanceRequest request, String markedByUsername) {
        Student student = studentRepository.findById(request.getStudentId())
            .orElseThrow(() -> new ResourceNotFoundException("Student", "id", request.getStudentId()));
        Course course = courseRepository.findById(request.getCourseId())
            .orElseThrow(() -> new ResourceNotFoundException("Course", "id", request.getCourseId()));
        User markedBy = userRepository.findByUsername(markedByUsername).orElse(null);

        Attendance attendance = attendanceRepository
            .findByStudentIdAndCourseIdAndAttendanceDate(student.getId(), course.getId(), request.getAttendanceDate())
            .orElse(Attendance.builder().student(student).course(course).build());

        attendance.setAttendanceDate(request.getAttendanceDate());
        attendance.setStatus(Attendance.AttendanceStatus.valueOf(request.getStatus().toUpperCase()));
        attendance.setRemarks(request.getRemarks());
        attendance.setMarkedBy(markedBy);

        return toResponse(attendanceRepository.save(attendance));
    }

    @Override
    @Transactional
    public List<AttendanceResponse> markBulk(List<AttendanceRequest> requests, String markedByUsername) {
        return requests.stream()
            .map(r -> mark(r, markedByUsername))
            .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public Page<AttendanceResponse> getByCourseAndDate(Long courseId, LocalDate date, Pageable pageable) {
        return attendanceRepository.findByCourseIdAndAttendanceDate(courseId, date, pageable)
            .map(this::toResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public List<AttendanceResponse> getByStudentAndCourse(Long studentId, Long courseId) {
        return attendanceRepository.findByStudentIdAndCourseId(studentId, courseId)
            .stream().map(this::toResponse).collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public AttendanceSummaryResponse getSummary(Long studentId, Long courseId) {
        Student student = studentRepository.findById(studentId)
            .orElseThrow(() -> new ResourceNotFoundException("Student", "id", studentId));
        Course course = courseRepository.findById(courseId)
            .orElseThrow(() -> new ResourceNotFoundException("Course", "id", courseId));

        List<Attendance> records = attendanceRepository.findByStudentIdAndCourseId(studentId, courseId);
        long total = records.size();
        long present = records.stream().filter(a -> a.getStatus() == Attendance.AttendanceStatus.PRESENT).count();
        long absent  = records.stream().filter(a -> a.getStatus() == Attendance.AttendanceStatus.ABSENT).count();
        long late    = records.stream().filter(a -> a.getStatus() == Attendance.AttendanceStatus.LATE).count();
        long excused = records.stream().filter(a -> a.getStatus() == Attendance.AttendanceStatus.EXCUSED).count();
        double pct   = total > 0 ? (present * 100.0 / total) : 0.0;

        return AttendanceSummaryResponse.builder()
            .studentId(studentId)
            .studentName(student.getUser().getFirstName() + " " + student.getUser().getLastName())
            .courseId(courseId)
            .courseName(course.getName())
            .totalClasses(total)
            .present(present).absent(absent).late(late).excused(excused)
            .attendancePercentage(Math.round(pct * 100.0) / 100.0)
            .build();
    }

    private AttendanceResponse toResponse(Attendance a) {
        return AttendanceResponse.builder()
            .id(a.getId())
            .studentId(a.getStudent().getId())
            .studentName(a.getStudent().getUser().getFirstName() + " " + a.getStudent().getUser().getLastName())
            .courseId(a.getCourse().getId())
            .courseName(a.getCourse().getName())
            .attendanceDate(a.getAttendanceDate())
            .status(a.getStatus().name())
            .remarks(a.getRemarks())
            .markedBy(a.getMarkedBy() != null ? a.getMarkedBy().getUsername() : null)
            .build();
    }
}
