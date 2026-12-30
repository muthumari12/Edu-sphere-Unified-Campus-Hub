package com.edusphere.dto.student;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

public class SemesterHistoryDto {
    private Integer semester;
    private String academicYear;
    private Integer totalCredits;
    private Double averageAttendancePercentage;
    private BigDecimal actualSemesterScore;
    private BigDecimal predictedSemesterScore;
    private List<StudentEnrolledSubjectDto> subjects = new ArrayList<>();

    public SemesterHistoryDto() {}

    public Integer getSemester() { return semester; }
    public void setSemester(Integer semester) { this.semester = semester; }

    public String getAcademicYear() { return academicYear; }
    public void setAcademicYear(String academicYear) { this.academicYear = academicYear; }

    public Integer getTotalCredits() { return totalCredits; }
    public void setTotalCredits(Integer totalCredits) { this.totalCredits = totalCredits; }

    public Double getAverageAttendancePercentage() { return averageAttendancePercentage; }
    public void setAverageAttendancePercentage(Double averageAttendancePercentage) { this.averageAttendancePercentage = averageAttendancePercentage; }

    public BigDecimal getActualSemesterScore() { return actualSemesterScore; }
    public void setActualSemesterScore(BigDecimal actualSemesterScore) { this.actualSemesterScore = actualSemesterScore; }

    public BigDecimal getPredictedSemesterScore() { return predictedSemesterScore; }
    public void setPredictedSemesterScore(BigDecimal predictedSemesterScore) { this.predictedSemesterScore = predictedSemesterScore; }

    public List<StudentEnrolledSubjectDto> getSubjects() { return subjects; }
    public void setSubjects(List<StudentEnrolledSubjectDto> subjects) { this.subjects = subjects; }
}
