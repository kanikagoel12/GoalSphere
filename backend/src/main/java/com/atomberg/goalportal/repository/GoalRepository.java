package com.atomberg.goalportal.repository;

import com.atomberg.goalportal.entity.Goal;
import com.atomberg.goalportal.entity.enums.GoalStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface GoalRepository extends JpaRepository<Goal, Long> {
    List<Goal> findByEmployeeId(Long employeeId);
    List<Goal> findByEmployeeIdIn(List<Long> employeeIds);
    List<Goal> findByStatus(GoalStatus status);
    List<Goal> findByLockedTrue();
    long countByStatus(GoalStatus status);
    long countByEmployeeId(Long employeeId);

    @Query("SELECT g FROM Goal g JOIN g.employee e WHERE e.manager.id = :managerId")
    List<Goal> findByManagerId(Long managerId);

    @Query("SELECT COALESCE(SUM(g.weightage), 0) FROM Goal g WHERE g.employee.id = :employeeId AND g.status != 'REJECTED'")
    Integer sumWeightageByEmployee(Long employeeId);
}
