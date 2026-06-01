package com.sms.repository.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "grades", indexes = {
    @Index(name = "idx_grades_student_id", columnList = "student_id"),
    @Index(name = "idx_grades_course_id", columnList = "course_id"),
    @Index(name = "idx_grades_enrollment_id", columnList = "enrollment_id")
}, uniqueConstraints = {
    @UniqueConstraint(name = "uk_grade_student_course", columnNames = {"student_id", "course_id"})
})
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Grade {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "student_id", nullable = false)
    private Student student;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "course_id", nullable = false)
    private Course course;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "enrollment_id", nullable = false)
    private Enrollment enrollment;

    @Column(name = "marks_obtained", nullable = false, columnDefinition = "DECIMAL(6,2)")
    private Double marksObtained;

    @Column(name = "total_marks", nullable = false, columnDefinition = "DECIMAL(6,2)")
    private Double totalMarks;

    @Column(name = "grade_letter", length = 5)
    private String gradeLetter;

    @Column(name = "grade_points", columnDefinition = "DECIMAL(4,2)")
    private Double gradePoints;

    @Column(name = "semester", length = 20)
    private String semester;

    @Column(name = "academic_year", length = 10)
    private String academicYear;

    @Column(name = "remarks", length = 200)
    private String remarks;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "entered_by")
    private User enteredBy;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}
