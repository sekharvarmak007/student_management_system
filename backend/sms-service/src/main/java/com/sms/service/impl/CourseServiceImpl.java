package com.sms.service.impl;

import com.sms.repository.entity.Course;
import com.sms.repository.entity.Department;
import com.sms.repository.entity.User;
import com.sms.repository.repository.CourseRepository;
import com.sms.repository.repository.DepartmentRepository;
import com.sms.repository.repository.EnrollmentRepository;
import com.sms.repository.repository.UserRepository;
import com.sms.service.CourseService;
import com.sms.service.dto.course.CourseRequest;
import com.sms.service.dto.course.CourseResponse;
import com.sms.service.exception.BadRequestException;
import com.sms.service.exception.ResourceNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class CourseServiceImpl implements CourseService {

    private final CourseRepository courseRepository;
    private final DepartmentRepository departmentRepository;
    private final UserRepository userRepository;
    private final EnrollmentRepository enrollmentRepository;

    @Override
    @Transactional
    @CacheEvict(value = "courses", allEntries = true)
    public CourseResponse create(CourseRequest request) {
        if (courseRepository.existsByCode(request.getCode())) {
            throw new BadRequestException("Course code already exists: " + request.getCode());
        }
        Course course = buildCourse(new Course(), request);
        return toResponse(courseRepository.save(course));
    }

    @Override
    @Transactional(readOnly = true)
    @Cacheable(value = "courses", key = "#id")
    public CourseResponse getById(Long id) {
        Course course = courseRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Course", "id", id));
        return toResponse(course);
    }

    @Override
    @Transactional(readOnly = true)
    @Cacheable(value = "coursesList", key = "#search + '_' + #departmentId + '_' + #status + '_' + #pageable.pageNumber")
    public Page<CourseResponse> getAll(String search, Long departmentId, String status, Pageable pageable) {
        Course.CourseStatus courseStatus = null;
        if (status != null && !status.isBlank()) {
            courseStatus = Course.CourseStatus.valueOf(status.toUpperCase());
        }
        return courseRepository.searchCourses(search, departmentId, courseStatus, pageable)
            .map(this::toResponse);
    }

    @Override
    @Transactional
    @CacheEvict(value = {"courses", "coursesList"}, allEntries = true)
    public CourseResponse update(Long id, CourseRequest request) {
        Course course = courseRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Course", "id", id));
        return toResponse(courseRepository.save(buildCourse(course, request)));
    }

    @Override
    @Transactional
    @CacheEvict(value = {"courses", "coursesList"}, allEntries = true)
    public void delete(Long id) {
        Course course = courseRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Course", "id", id));
        courseRepository.delete(course);
    }

    @Override
    @Transactional
    @CacheEvict(value = "courses", key = "#courseId")
    public CourseResponse assignTeacher(Long courseId, Long teacherId) {
        Course course = courseRepository.findById(courseId)
            .orElseThrow(() -> new ResourceNotFoundException("Course", "id", courseId));
        User teacher = userRepository.findById(teacherId)
            .orElseThrow(() -> new ResourceNotFoundException("User", "id", teacherId));
        course.setTeacher(teacher);
        return toResponse(courseRepository.save(course));
    }

    private Course buildCourse(Course course, CourseRequest request) {
        if (request.getCode() != null) course.setCode(request.getCode());
        if (request.getName() != null) course.setName(request.getName());
        if (request.getDescription() != null) course.setDescription(request.getDescription());
        if (request.getCreditHours() != null) course.setCreditHours(request.getCreditHours());
        if (request.getMaxStudents() != null) course.setMaxStudents(request.getMaxStudents());
        if (request.getSemester() != null) course.setSemester(request.getSemester());
        if (request.getAcademicYear() != null) course.setAcademicYear(request.getAcademicYear());
        if (request.getStatus() != null) {
            course.setStatus(Course.CourseStatus.valueOf(request.getStatus()));
        }
        if (request.getDepartmentId() != null) {
            Department dept = departmentRepository.findById(request.getDepartmentId())
                .orElseThrow(() -> new ResourceNotFoundException("Department", "id", request.getDepartmentId()));
            course.setDepartment(dept);
        }
        if (request.getTeacherId() != null) {
            User teacher = userRepository.findById(request.getTeacherId())
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", request.getTeacherId()));
            course.setTeacher(teacher);
        }
        return course;
    }

    private CourseResponse toResponse(Course course) {
        long enrolledCount = enrollmentRepository.countByCourseId(course.getId());
        return CourseResponse.builder()
            .id(course.getId())
            .code(course.getCode())
            .name(course.getName())
            .description(course.getDescription())
            .creditHours(course.getCreditHours())
            .departmentId(course.getDepartment() != null ? course.getDepartment().getId() : null)
            .departmentName(course.getDepartment() != null ? course.getDepartment().getName() : null)
            .teacherId(course.getTeacher() != null ? course.getTeacher().getId() : null)
            .teacherName(course.getTeacher() != null
                ? course.getTeacher().getFirstName() + " " + course.getTeacher().getLastName() : null)
            .maxStudents(course.getMaxStudents())
            .enrolledCount(enrolledCount)
            .syllabusUrl(course.getSyllabusUrl())
            .status(course.getStatus().name())
            .semester(course.getSemester())
            .academicYear(course.getAcademicYear())
            .createdAt(course.getCreatedAt())
            .build();
    }
}
