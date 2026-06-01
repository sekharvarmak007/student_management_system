package com.sms.service.impl;

import com.sms.repository.entity.*;
import com.sms.repository.repository.*;
import com.sms.service.GradeService;
import com.sms.service.StudentService;
import com.sms.service.dto.grade.GradeRequest;
import com.sms.service.dto.grade.GradeResponse;
import com.sms.service.exception.BadRequestException;
import com.sms.service.exception.ResourceNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Lazy;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class GradeServiceImpl implements GradeService {

    private final GradeRepository gradeRepository;
    private final StudentRepository studentRepository;
    private final CourseRepository courseRepository;
    private final EnrollmentRepository enrollmentRepository;
    private final UserRepository userRepository;
    private final StudentService studentService;

    public GradeServiceImpl(GradeRepository gradeRepository, StudentRepository studentRepository,
                            CourseRepository courseRepository, EnrollmentRepository enrollmentRepository,
                            UserRepository userRepository, @Lazy StudentService studentService) {
        this.gradeRepository = gradeRepository;
        this.studentRepository = studentRepository;
        this.courseRepository = courseRepository;
        this.enrollmentRepository = enrollmentRepository;
        this.userRepository = userRepository;
        this.studentService = studentService;
    }

    @Override
    @Transactional
    public GradeResponse enterGrade(GradeRequest request, String enteredByUsername) {
        if (gradeRepository.existsByStudentIdAndCourseId(request.getStudentId(), request.getCourseId())) {
            throw new BadRequestException("Grade already exists for this student/course. Use update instead.");
        }

        Student student = studentRepository.findById(request.getStudentId())
            .orElseThrow(() -> new ResourceNotFoundException("Student", "id", request.getStudentId()));
        Course course = courseRepository.findById(request.getCourseId())
            .orElseThrow(() -> new ResourceNotFoundException("Course", "id", request.getCourseId()));
        Enrollment enrollment = enrollmentRepository.findById(request.getEnrollmentId())
            .orElseThrow(() -> new ResourceNotFoundException("Enrollment", "id", request.getEnrollmentId()));
        User enteredBy = userRepository.findByUsername(enteredByUsername).orElse(null);

        Grade grade = Grade.builder()
            .student(student).course(course).enrollment(enrollment)
            .marksObtained(request.getMarksObtained())
            .totalMarks(request.getTotalMarks())
            .semester(request.getSemester())
            .academicYear(request.getAcademicYear())
            .remarks(request.getRemarks())
            .enteredBy(enteredBy)
            .build();

        calculateLetterGrade(grade);
        grade = gradeRepository.save(grade);
        studentService.updateGpa(student.getId());
        return toResponse(grade);
    }

    @Override
    @Transactional
    public GradeResponse updateGrade(Long id, GradeRequest request) {
        Grade grade = gradeRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Grade", "id", id));
        if (request.getMarksObtained() != null) grade.setMarksObtained(request.getMarksObtained());
        if (request.getTotalMarks() != null) grade.setTotalMarks(request.getTotalMarks());
        if (request.getRemarks() != null) grade.setRemarks(request.getRemarks());
        calculateLetterGrade(grade);
        grade = gradeRepository.save(grade);
        studentService.updateGpa(grade.getStudent().getId());
        return toResponse(grade);
    }

    @Override
    @Transactional(readOnly = true)
    public GradeResponse getById(Long id) {
        return toResponse(gradeRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Grade", "id", id)));
    }

    @Override
    @Transactional(readOnly = true)
    public List<GradeResponse> getByStudent(Long studentId) {
        return gradeRepository.findByStudentId(studentId).stream()
            .map(this::toResponse).collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public Page<GradeResponse> getByCourse(Long courseId, Pageable pageable) {
        return gradeRepository.findByCourseId(courseId, pageable).map(this::toResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public Double calculateGpa(Long studentId) {
        return gradeRepository.calculateGpaByStudentId(studentId).orElse(0.0);
    }

    private void calculateLetterGrade(Grade grade) {
        double percentage = (grade.getMarksObtained() / grade.getTotalMarks()) * 100;
        String letter;
        double points;
        if (percentage >= 90)      { letter = "A+"; points = 4.0; }
        else if (percentage >= 85) { letter = "A";  points = 4.0; }
        else if (percentage >= 80) { letter = "A-"; points = 3.7; }
        else if (percentage >= 75) { letter = "B+"; points = 3.3; }
        else if (percentage >= 70) { letter = "B";  points = 3.0; }
        else if (percentage >= 65) { letter = "B-"; points = 2.7; }
        else if (percentage >= 60) { letter = "C+"; points = 2.3; }
        else if (percentage >= 55) { letter = "C";  points = 2.0; }
        else if (percentage >= 50) { letter = "C-"; points = 1.7; }
        else if (percentage >= 45) { letter = "D";  points = 1.0; }
        else                       { letter = "F";  points = 0.0; }
        grade.setGradeLetter(letter);
        grade.setGradePoints(points);
    }

    private GradeResponse toResponse(Grade g) {
        double percentage = g.getTotalMarks() > 0
            ? Math.round((g.getMarksObtained() / g.getTotalMarks()) * 10000.0) / 100.0 : 0;
        return GradeResponse.builder()
            .id(g.getId())
            .studentId(g.getStudent().getId())
            .studentName(g.getStudent().getUser().getFirstName() + " " + g.getStudent().getUser().getLastName())
            .courseId(g.getCourse().getId())
            .courseName(g.getCourse().getName())
            .marksObtained(g.getMarksObtained())
            .totalMarks(g.getTotalMarks())
            .percentage(percentage)
            .gradeLetter(g.getGradeLetter())
            .gradePoints(g.getGradePoints())
            .semester(g.getSemester())
            .academicYear(g.getAcademicYear())
            .remarks(g.getRemarks())
            .build();
    }
}
