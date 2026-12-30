package com.edusphere.entity;

import jakarta.persistence.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "semester_results", uniqueConstraints = {
    @UniqueConstraint(name = "uk_student_sem_year_result", columnNames = {"student_id", "semester", "academic_year"})
})
@EntityListeners(AuditingEntityListener.class)
public class SemesterResult {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "student_id", nullable = false)
    private StudentProfile student;

    @Column(nullable = false)
    private Integer semester;

    @Column(name = "academic_year", nullable = false, length = 20)
    private String academicYear;

    @Column(name = "predicted_semester_score", precision = 5, scale = 2)
    private BigDecimal predictedSemesterScore;

    @Column(name = "actual_semester_score", precision = 5, scale = 2)
    private BigDecimal actualSemesterScore;

    @CreatedDate
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @LastModifiedDate
    @Column(nullable = false)
    private LocalDateTime updatedAt;

    public SemesterResult() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public StudentProfile getStudent() { return student; }
    public void setStudent(StudentProfile student) { this.student = student; }

    public Integer getSemester() { return semester; }
    public void setSemester(Integer semester) { this.semester = semester; }

    public String getAcademicYear() { return academicYear; }
    public void setAcademicYear(String academicYear) { this.academicYear = academicYear; }

    public BigDecimal getPredictedSemesterScore() { return predictedSemesterScore; }
    public void setPredictedSemesterScore(BigDecimal predictedSemesterScore) { this.predictedSemesterScore = predictedSemesterScore; }

    public BigDecimal getActualSemesterScore() { return actualSemesterScore; }
    public void setActualSemesterScore(BigDecimal actualSemesterScore) { this.actualSemesterScore = actualSemesterScore; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
