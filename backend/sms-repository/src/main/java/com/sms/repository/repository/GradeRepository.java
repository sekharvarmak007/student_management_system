package com.sms.repository.repository;

import com.sms.repository.entity.Grade;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface GradeRepository extends JpaRepository<Grade, Long> {
    Optional<Grade> findByStudentIdAndCourseId(Long studentId, Long courseId);
    List<Grade> findByStudentId(Long studentId);
    Page<Grade> findByCourseId(Long courseId, Pageable pageable);
    boolean existsByStudentIdAndCourseId(Long studentId, Long courseId);

    @Query("""
        SELECT AVG(g.gradePoints) FROM Grade g
        WHERE g.student.id = :studentId
    """)
    Optional<Double> calculateGpaByStudentId(@Param("studentId") Long studentId);

    @Query("""
        SELECT g.gradeLetter, COUNT(g) FROM Grade g
        WHERE g.course.id = :courseId
        GROUP BY g.gradeLetter
    """)
    List<Object[]> getGradeDistributionByCourse(@Param("courseId") Long courseId);

    @Query("SELECT AVG(g.gradePoints) FROM Grade g")
    Double getOverallAverageGpa();
}
