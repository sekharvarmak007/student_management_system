package com.sms.repository.repository;

import com.sms.repository.entity.Student;
import com.sms.repository.entity.Student.StudentStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface StudentRepository extends JpaRepository<Student, Long>,
        JpaSpecificationExecutor<Student> {

    Optional<Student> findByStudentId(String studentId);
    Optional<Student> findByUserId(Long userId);
    boolean existsByStudentId(String studentId);

    Page<Student> findByDepartmentId(Long departmentId, Pageable pageable);
    Page<Student> findByStatus(StudentStatus status, Pageable pageable);

    @Query("""
        SELECT s FROM Student s
        JOIN s.user u
        WHERE (:search IS NULL OR
            LOWER(u.firstName) LIKE LOWER(CONCAT('%', :search, '%')) OR
            LOWER(u.lastName) LIKE LOWER(CONCAT('%', :search, '%')) OR
            LOWER(s.studentId) LIKE LOWER(CONCAT('%', :search, '%')) OR
            LOWER(u.email) LIKE LOWER(CONCAT('%', :search, '%')))
        AND (:departmentId IS NULL OR s.department.id = :departmentId)
        AND (:status IS NULL OR s.status = :status)
    """)
    Page<Student> searchStudents(
        @Param("search") String search,
        @Param("departmentId") Long departmentId,
        @Param("status") StudentStatus status,
        Pageable pageable
    );

    @Query("SELECT COUNT(s) FROM Student s WHERE s.status = 'ACTIVE'")
    long countActiveStudents();

    @Query("SELECT s.department.name, COUNT(s) FROM Student s GROUP BY s.department.name")
    java.util.List<Object[]> countStudentsByDepartment();
}
