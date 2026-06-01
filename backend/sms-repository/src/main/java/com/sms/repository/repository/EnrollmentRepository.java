package com.sms.repository.repository;

import com.sms.repository.entity.Enrollment;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface EnrollmentRepository extends JpaRepository<Enrollment, Long> {
    Optional<Enrollment> findByStudentIdAndCourseId(Long studentId, Long courseId);
    boolean existsByStudentIdAndCourseId(Long studentId, Long courseId);
    Page<Enrollment> findByStudentId(Long studentId, Pageable pageable);
    Page<Enrollment> findByCourseId(Long courseId, Pageable pageable);
    List<Enrollment> findByStudentIdAndStatus(Long studentId, Enrollment.EnrollmentStatus status);
    long countByCourseId(Long courseId);

    @Query("SELECT COUNT(e) FROM Enrollment e WHERE e.status = 'ENROLLED'")
    long countActiveEnrollments();

    @Query("""
        SELECT MONTH(e.enrolledAt), COUNT(e)
        FROM Enrollment e
        WHERE YEAR(e.enrolledAt) = :year
        GROUP BY MONTH(e.enrolledAt)
        ORDER BY MONTH(e.enrolledAt)
    """)
    List<Object[]> countEnrollmentsByMonth(@Param("year") int year);
}
