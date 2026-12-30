package com.edusphere.repository;

import com.edusphere.entity.SemesterResult;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface SemesterResultRepository extends JpaRepository<SemesterResult, Long> {
    List<SemesterResult> findByStudentIdOrderBySemesterAsc(Long studentId);
    Optional<SemesterResult> findByStudentIdAndSemesterAndAcademicYear(Long studentId, Integer semester, String academicYear);
    Optional<SemesterResult> findByStudentIdAndSemester(Long studentId, Integer semester);
}
