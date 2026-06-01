package com.sms.service.impl;

import com.sms.repository.entity.Student;
import com.sms.repository.entity.User;
import com.sms.repository.repository.*;
import com.sms.service.dto.student.StudentRequest;
import com.sms.service.dto.student.StudentResponse;
import com.sms.service.exception.BadRequestException;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class StudentServiceImplTest {

    @Mock private StudentRepository studentRepository;
    @Mock private UserRepository userRepository;
    @Mock private RoleRepository roleRepository;
    @Mock private DepartmentRepository departmentRepository;
    @Mock private GradeRepository gradeRepository;
    @Mock private PasswordEncoder passwordEncoder;

    @InjectMocks
    private StudentServiceImpl studentService;

    private StudentRequest validRequest;

    @BeforeEach
    void setUp() {
        validRequest = new StudentRequest();
        validRequest.setStudentId("STU-001");
        validRequest.setUsername("john.doe");
        validRequest.setEmail("john@sms.edu");
        validRequest.setPassword("Password@123");
        validRequest.setFirstName("John");
        validRequest.setLastName("Doe");
    }

    @Test
    void create_shouldThrow_whenStudentIdExists() {
        when(studentRepository.existsByStudentId("STU-001")).thenReturn(true);

        assertThatThrownBy(() -> studentService.create(validRequest))
            .isInstanceOf(BadRequestException.class)
            .hasMessageContaining("Student ID already exists");
    }

    @Test
    void create_shouldThrow_whenUsernameExists() {
        when(studentRepository.existsByStudentId(anyString())).thenReturn(false);
        when(userRepository.existsByUsername("john.doe")).thenReturn(true);

        assertThatThrownBy(() -> studentService.create(validRequest))
            .isInstanceOf(BadRequestException.class)
            .hasMessageContaining("Username already exists");
    }

    @Test
    void getById_shouldThrow_whenNotFound() {
        when(studentRepository.findById(999L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> studentService.getById(999L))
            .isInstanceOf(com.sms.service.exception.ResourceNotFoundException.class);
    }

    @Test
    void updateGpa_shouldUpdateStudentGpa() {
        User user = User.builder().firstName("Jane").lastName("Doe").email("j@j.com")
            .username("janedoe").password("x").build();
        Student student = Student.builder().id(1L).studentId("STU-002").user(user)
            .status(Student.StudentStatus.ACTIVE).build();

        when(studentRepository.findById(1L)).thenReturn(Optional.of(student));
        when(gradeRepository.calculateGpaByStudentId(1L)).thenReturn(Optional.of(3.75));
        when(studentRepository.save(any())).thenReturn(student);

        studentService.updateGpa(1L);

        assertThat(student.getGpa()).isEqualTo(3.75);
        verify(studentRepository).save(student);
    }
}
