package com.sms.service.impl;

import com.sms.repository.entity.*;
import com.sms.repository.entity.Role.RoleName;
import com.sms.repository.repository.*;
import com.sms.service.StudentService;
import com.sms.service.dto.student.StudentRequest;
import com.sms.service.dto.student.StudentResponse;
import com.sms.service.exception.BadRequestException;
import com.sms.service.exception.ResourceNotFoundException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.*;
import java.util.Set;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class StudentServiceImpl implements StudentService {

    private final StudentRepository studentRepository;
    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final DepartmentRepository departmentRepository;
    private final GradeRepository gradeRepository;
    private final PasswordEncoder passwordEncoder;

    private static final String UPLOAD_DIR = "uploads/photos/";

    @Override
    @Transactional
    @CacheEvict(value = "students", allEntries = true)
    public StudentResponse create(StudentRequest request) {
        if (studentRepository.existsByStudentId(request.getStudentId())) {
            throw new BadRequestException("Student ID already exists: " + request.getStudentId());
        }
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new BadRequestException("Username already exists: " + request.getUsername());
        }
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("Email already exists: " + request.getEmail());
        }

        Role studentRole = roleRepository.findByName(RoleName.ROLE_STUDENT)
            .orElseThrow(() -> new ResourceNotFoundException("STUDENT role not found"));

        User user = User.builder()
            .username(request.getUsername())
            .email(request.getEmail())
            .password(passwordEncoder.encode(request.getPassword()))
            .firstName(request.getFirstName())
            .lastName(request.getLastName())
            .phone(request.getPhone())
            .roles(Set.of(studentRole))
            .enabled(true)
            .build();
        user = userRepository.save(user);

        Department department = null;
        if (request.getDepartmentId() != null) {
            department = departmentRepository.findById(request.getDepartmentId())
                .orElseThrow(() -> new ResourceNotFoundException("Department", "id", request.getDepartmentId()));
        }

        Student student = Student.builder()
            .studentId(request.getStudentId())
            .user(user)
            .department(department)
            .dateOfBirth(request.getDateOfBirth())
            .gender(request.getGender())
            .address(request.getAddress())
            .enrollmentYear(request.getEnrollmentYear())
            .graduationYear(request.getGraduationYear())
            .status(request.getStatus() != null
                ? Student.StudentStatus.valueOf(request.getStatus())
                : Student.StudentStatus.ACTIVE)
            .build();

        student = studentRepository.save(student);
        return toResponse(student);
    }

    @Override
    @Transactional(readOnly = true)
    @Cacheable(value = "students", key = "#id")
    public StudentResponse getById(Long id) {
        Student student = studentRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Student", "id", id));
        return toResponse(student);
    }

    @Override
    @Transactional(readOnly = true)
    public StudentResponse getByStudentId(String studentId) {
        Student student = studentRepository.findByStudentId(studentId)
            .orElseThrow(() -> new ResourceNotFoundException("Student", "studentId", studentId));
        return toResponse(student);
    }

    @Override
    @Transactional(readOnly = true)
    @Cacheable(value = "studentsList", key = "#search + '_' + #departmentId + '_' + #status + '_' + #pageable.pageNumber")
    public Page<StudentResponse> getAll(String search, Long departmentId, String status, Pageable pageable) {
        Student.StudentStatus studentStatus = null;
        if (status != null && !status.isBlank()) {
            studentStatus = Student.StudentStatus.valueOf(status.toUpperCase());
        }
        return studentRepository.searchStudents(search, departmentId, studentStatus, pageable)
            .map(this::toResponse);
    }

    @Override
    @Transactional
    @CacheEvict(value = {"students", "studentsList"}, allEntries = true)
    public StudentResponse update(Long id, StudentRequest request) {
        Student student = studentRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Student", "id", id));

        User user = student.getUser();
        if (request.getFirstName() != null) user.setFirstName(request.getFirstName());
        if (request.getLastName() != null) user.setLastName(request.getLastName());
        if (request.getPhone() != null) user.setPhone(request.getPhone());
        userRepository.save(user);

        if (request.getDepartmentId() != null) {
            Department dept = departmentRepository.findById(request.getDepartmentId())
                .orElseThrow(() -> new ResourceNotFoundException("Department", "id", request.getDepartmentId()));
            student.setDepartment(dept);
        }
        if (request.getDateOfBirth() != null) student.setDateOfBirth(request.getDateOfBirth());
        if (request.getGender() != null) student.setGender(request.getGender());
        if (request.getAddress() != null) student.setAddress(request.getAddress());
        if (request.getEnrollmentYear() != null) student.setEnrollmentYear(request.getEnrollmentYear());
        if (request.getGraduationYear() != null) student.setGraduationYear(request.getGraduationYear());
        if (request.getStatus() != null) {
            student.setStatus(Student.StudentStatus.valueOf(request.getStatus()));
        }

        return toResponse(studentRepository.save(student));
    }

    @Override
    @Transactional
    @CacheEvict(value = {"students", "studentsList"}, allEntries = true)
    public void delete(Long id) {
        Student student = studentRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Student", "id", id));
        studentRepository.delete(student);
    }

    @Override
    @Transactional
    @CacheEvict(value = "students", key = "#id")
    public StudentResponse uploadPhoto(Long id, MultipartFile photo) {
        Student student = studentRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Student", "id", id));

        try {
            Path uploadPath = Paths.get(UPLOAD_DIR);
            Files.createDirectories(uploadPath);

            String filename = UUID.randomUUID() + "_" + photo.getOriginalFilename();
            Path filePath = uploadPath.resolve(filename);
            Files.copy(photo.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

            student.getUser().setProfilePhotoUrl("/uploads/photos/" + filename);
            userRepository.save(student.getUser());
        } catch (IOException e) {
            throw new BadRequestException("Failed to upload photo: " + e.getMessage());
        }

        return toResponse(studentRepository.save(student));
    }

    @Override
    @Transactional
    public void updateGpa(Long studentId) {
        Student student = studentRepository.findById(studentId)
            .orElseThrow(() -> new ResourceNotFoundException("Student", "id", studentId));
        Double gpa = gradeRepository.calculateGpaByStudentId(studentId).orElse(0.0);
        student.setGpa(gpa);
        studentRepository.save(student);
    }

    private StudentResponse toResponse(Student student) {
        User user = student.getUser();
        return StudentResponse.builder()
            .id(student.getId())
            .studentId(student.getStudentId())
            .userId(user.getId())
            .username(user.getUsername())
            .email(user.getEmail())
            .firstName(user.getFirstName())
            .lastName(user.getLastName())
            .phone(user.getPhone())
            .profilePhotoUrl(user.getProfilePhotoUrl())
            .departmentId(student.getDepartment() != null ? student.getDepartment().getId() : null)
            .departmentName(student.getDepartment() != null ? student.getDepartment().getName() : null)
            .dateOfBirth(student.getDateOfBirth())
            .gender(student.getGender())
            .address(student.getAddress())
            .enrollmentYear(student.getEnrollmentYear())
            .graduationYear(student.getGraduationYear())
            .status(student.getStatus().name())
            .gpa(student.getGpa())
            .createdAt(student.getCreatedAt())
            .build();
    }
}
