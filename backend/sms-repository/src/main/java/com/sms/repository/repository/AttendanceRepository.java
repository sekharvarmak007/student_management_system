package com.sms.repository.repository;

import com.sms.repository.entity.Attendance;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface AttendanceRepository extends JpaRepository<Attendance, Long> {
    Optional<Attendance> findByStudentIdAndCourseIdAndAttendanceDate(
        Long studentId, Long courseId, LocalDate date);

    List<Attendance> findByStudentIdAndCourseId(Long studentId, Long courseId);

    Page<Attendance> findByCourseIdAndAttendanceDate(Long courseId, LocalDate date, Pageable pageable);

    @Query("""
        SELECT COUNT(a) FROM Attendance a
        WHERE a.student.id = :studentId
        AND a.course.id = :courseId
        AND a.status = 'PRESENT'
    """)
    long countPresentByStudentAndCourse(@Param("studentId") Long studentId,
                                        @Param("courseId") Long courseId);

    @Query("""
        SELECT COUNT(a) FROM Attendance a
        WHERE a.student.id = :studentId
        AND a.course.id = :courseId
    """)
    long countTotalByStudentAndCourse(@Param("studentId") Long studentId,
                                      @Param("courseId") Long courseId);

    @Query("""
        SELECT a.course.name,
               SUM(CASE WHEN a.status = 'PRESENT' THEN 1 ELSE 0 END) * 100.0 / COUNT(a)
        FROM Attendance a
        GROUP BY a.course.id, a.course.name
    """)
    List<Object[]> getAttendancePercentagePerCourse();

    List<Attendance> findByStudentIdAndAttendanceDateBetween(
        Long studentId, LocalDate start, LocalDate end);
}
