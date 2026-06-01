package com.sms.service.impl;

import com.sms.repository.entity.Course;
import com.sms.repository.entity.Enrollment;
import com.sms.repository.entity.Student;
import com.sms.repository.repository.CourseRepository;
import com.sms.repository.repository.EnrollmentRepository;
import com.sms.repository.repository.StudentRepository;
import com.sms.service.EnrollmentService;
import com.sms.service.dto.enrollment.EnrollmentRequest;
import com.sms.service.dto.enrollment.EnrollmentResponse;
import com.sms.service.exception.BadRequestException;
import com.sms.service.exception.ResourceNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class EnrollmentServiceImpl implements EnrollmentService {

    private final EnrollmentRepository enrollmentRepository;
    private final StudentRepository studentRepository;
    private final CourseRepository courseRepository;

    @Override
    @Transactional
    public EnrollmentResponse enroll(EnrollmentRequest request) {
        if (enrollmentRepository.existsByStudentIdAndCourseId(request.getStudentId(), request.getCourseId())) {
            throw new BadRequestException("Student is already enrolled in this course");
        }

        Student student = studentRepository.findById(request.getStudentId())
            .orElseThrow(() -> new ResourceNotFoundException("Student", "id", request.getStudentId()));
        Course course = courseRepository.findById(request.getCourseId())
            .orElseThrow(() -> new ResourceNotFoundException("Course", "id", request.getCourseId()));

        if (course.getMaxStudents() != null) {
            long enrolled = enrollmentRepository.countByCourseId(course.getId());
            if (enrolled >= course.getMaxStudents()) {
                throw new BadRequestException("Course is at maximum capacity");
            }
        }

        Enrollment enrollment = Enrollment.builder()
            .student(student)
            .course(course)
            .status(Enrollment.EnrollmentStatus.ENROLLED)
            .build();

        return toResponse(enrollmentRepository.save(enrollment));
    }

    @Override
    @Transactional
    public EnrollmentResponse drop(Long enrollmentId) {
        Enrollment enrollment = enrollmentRepository.findById(enrollmentId)
            .orElseThrow(() -> new ResourceNotFoundException("Enrollment", "id", enrollmentId));

        if (enrollment.getStatus() == Enrollment.EnrollmentStatus.DROPPED) {
            throw new BadRequestException("Enrollment already dropped");
        }

        enrollment.setStatus(Enrollment.EnrollmentStatus.DROPPED);
        enrollment.setDroppedAt(java.time.LocalDateTime.now());
        return toResponse(enrollmentRepository.save(enrollment));
    }

    @Override
    @Transactional(readOnly = true)
    public Page<EnrollmentResponse> getByStudent(Long studentId, Pageable pageable) {
        return enrollmentRepository.findByStudentId(studentId, pageable).map(this::toResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<EnrollmentResponse> getByCourse(Long courseId, Pageable pageable) {
        return enrollmentRepository.findByCourseId(courseId, pageable).map(this::toResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public EnrollmentResponse getById(Long id) {
        return toResponse(enrollmentRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Enrollment", "id", id)));
    }

    private EnrollmentResponse toResponse(Enrollment e) {
        Student student = e.getStudent();
        Course course = e.getCourse();
        return EnrollmentResponse.builder()
            .id(e.getId())
            .studentId(student.getId())
            .studentName(student.getUser().getFirstName() + " " + student.getUser().getLastName())
            .studentCode(student.getStudentId())
            .courseId(course.getId())
            .courseName(course.getName())
            .courseCode(course.getCode())
            .status(e.getStatus().name())
            .enrolledAt(e.getEnrolledAt())
            .droppedAt(e.getDroppedAt())
            .build();
    }
}
