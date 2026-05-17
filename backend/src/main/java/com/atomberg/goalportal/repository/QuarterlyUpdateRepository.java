package com.atomberg.goalportal.repository;

import com.atomberg.goalportal.entity.QuarterlyUpdate;
import com.atomberg.goalportal.entity.enums.CheckinStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface QuarterlyUpdateRepository extends JpaRepository<QuarterlyUpdate, Long> {
    List<QuarterlyUpdate> findByGoalId(Long goalId);
    Optional<QuarterlyUpdate> findByGoalIdAndQuarter(Long goalId, Integer quarter);
    long countByStatus(CheckinStatus status);
    List<QuarterlyUpdate> findByGoalEmployeeId(Long employeeId);
}
