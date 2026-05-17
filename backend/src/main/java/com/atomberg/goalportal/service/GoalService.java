package com.atomberg.goalportal.service;

import com.atomberg.goalportal.dto.*;
import com.atomberg.goalportal.entity.Goal;
import com.atomberg.goalportal.entity.User;
import com.atomberg.goalportal.entity.enums.GoalStatus;
import com.atomberg.goalportal.exception.BusinessException;
import com.atomberg.goalportal.exception.ResourceNotFoundException;
import com.atomberg.goalportal.mapper.EntityMapper;
import com.atomberg.goalportal.repository.GoalRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class GoalService {
    private static final int MAX_GOALS = 8;
    private static final int REQUIRED_WEIGHTAGE = 100;

    private final GoalRepository goalRepository;
    private final UserService userService;
    private final AuditService auditService;

    public List<GoalResponse> getByEmployee(Long employeeId) {
        return goalRepository.findByEmployeeId(employeeId).stream()
                .map(g -> EntityMapper.toGoalResponse(g, true))
                .collect(Collectors.toList());
    }

    public List<GoalResponse> getByManager(Long managerId) {
        return goalRepository.findByManagerId(managerId).stream()
                .map(g -> EntityMapper.toGoalResponse(g, true))
                .collect(Collectors.toList());
    }

    public List<GoalResponse> getAll() {
        return goalRepository.findAll().stream()
                .map(g -> EntityMapper.toGoalResponse(g, true))
                .collect(Collectors.toList());
    }

    public GoalResponse getById(Long id) {
        Goal goal = findGoal(id);
        return EntityMapper.toGoalResponse(goal, true);
    }

    @Transactional
    public GoalResponse create(Long employeeId, GoalRequest request) {
        User employee = userService.findUser(employeeId);
        List<Goal> existing = goalRepository.findByEmployeeId(employeeId);
        long activeCount = existing.stream().filter(g -> g.getStatus() != GoalStatus.REJECTED).count();
        if (activeCount >= MAX_GOALS) {
            throw new BusinessException("Maximum " + MAX_GOALS + " goals allowed");
        }
        if (Boolean.TRUE.equals(existing.stream().anyMatch(Goal::getSubmitted))) {
            boolean allLocked = existing.stream().filter(Goal::getSubmitted).allMatch(Goal::getLocked);
            if (allLocked) {
                throw new BusinessException("Goals are locked. Contact admin to unlock.");
            }
        }
        int currentWeight = goalRepository.sumWeightageByEmployee(employeeId);
        if (currentWeight + request.getWeightage() > REQUIRED_WEIGHTAGE) {
            throw new BusinessException("Total weightage cannot exceed 100%. Current: " + currentWeight + "%");
        }
        Goal goal = Goal.builder()
                .employee(employee)
                .thrustArea(request.getThrustArea())
                .title(request.getTitle())
                .description(request.getDescription())
                .unitOfMeasurement(request.getUnitOfMeasurement())
                .target(request.getTarget())
                .weightage(request.getWeightage())
                .status(GoalStatus.DRAFT)
                .submitted(false)
                .locked(false)
                .build();
        goal = goalRepository.save(goal);
        auditService.log("GOAL", goal.getId(), "CREATED", employee, "Goal created");
        return EntityMapper.toGoalResponse(goal, false);
    }

    @Transactional
    public GoalResponse update(Long goalId, Long employeeId, GoalRequest request) {
        Goal goal = findGoal(goalId);
        validateEmployeeOwnership(goal, employeeId);
        if (Boolean.TRUE.equals(goal.getLocked()) || Boolean.TRUE.equals(goal.getSubmitted())) {
            throw new BusinessException("Cannot edit submitted or locked goals");
        }
        int otherWeight = goalRepository.sumWeightageByEmployee(employeeId) - goal.getWeightage();
        if (otherWeight + request.getWeightage() > REQUIRED_WEIGHTAGE) {
            throw new BusinessException("Total weightage cannot exceed 100%");
        }
        goal.setThrustArea(request.getThrustArea());
        goal.setTitle(request.getTitle());
        goal.setDescription(request.getDescription());
        goal.setUnitOfMeasurement(request.getUnitOfMeasurement());
        goal.setTarget(request.getTarget());
        goal.setWeightage(request.getWeightage());
        goal = goalRepository.save(goal);
        return EntityMapper.toGoalResponse(goal, false);
    }

    @Transactional
    public void delete(Long goalId, Long employeeId) {
        Goal goal = findGoal(goalId);
        validateEmployeeOwnership(goal, employeeId);
        if (Boolean.TRUE.equals(goal.getSubmitted())) {
            throw new BusinessException("Cannot delete submitted goals");
        }
        goalRepository.delete(goal);
    }

    @Transactional
    public List<GoalResponse> submitGoals(Long employeeId) {
        List<Goal> goals = goalRepository.findByEmployeeId(employeeId);
        List<Goal> drafts = goals.stream()
                .filter(g -> g.getStatus() == GoalStatus.DRAFT || g.getStatus() == GoalStatus.REJECTED)
                .collect(Collectors.toList());
        if (drafts.isEmpty()) {
            throw new BusinessException("No draft goals to submit");
        }
        int totalWeight = drafts.stream().mapToInt(Goal::getWeightage).sum();
        long allGoals = goals.stream().filter(g -> g.getStatus() != GoalStatus.REJECTED).count();
        int fullWeight = goalRepository.sumWeightageByEmployee(employeeId);
        if (fullWeight != REQUIRED_WEIGHTAGE) {
            throw new BusinessException("Total weightage must equal 100%. Current: " + fullWeight + "%");
        }
        for (Goal goal : drafts) {
            goal.setSubmitted(true);
            goal.setStatus(GoalStatus.SUBMITTED);
            goalRepository.save(goal);
        }
        User employee = userService.findUser(employeeId);
        auditService.log("GOAL", employeeId, "SUBMITTED", employee, "Goals submitted for approval");
        return getByEmployee(employeeId);
    }

    @Transactional
    public GoalResponse approve(Long goalId, Long managerId, ApprovalRequest request) {
        Goal goal = findGoal(goalId);
        if (goal.getEmployee().getManager() == null || !goal.getEmployee().getManager().getId().equals(managerId)) {
            throw new BusinessException("Not authorized to approve this goal");
        }
        if (request.getStatus() != GoalStatus.APPROVED && request.getStatus() != GoalStatus.REJECTED) {
            throw new BusinessException("Status must be APPROVED or REJECTED");
        }
        if (request.getTarget() != null) goal.setTarget(request.getTarget());
        if (request.getWeightage() != null) {
            if (request.getWeightage() < 10) throw new BusinessException("Minimum weightage is 10%");
            goal.setWeightage(request.getWeightage());
        }
        goal.setStatus(request.getStatus());
        goal.setManagerComment(request.getComment());
        if (request.getStatus() == GoalStatus.APPROVED) {
            goal.setLocked(true);
        }
        goal = goalRepository.save(goal);
        User manager = userService.findUser(managerId);
        auditService.log("GOAL", goalId, request.getStatus().name(), manager, request.getComment());
        return EntityMapper.toGoalResponse(goal, true);
    }

    @Transactional
    public GoalResponse unlockGoal(Long goalId, Long adminId) {
        Goal goal = findGoal(goalId);
        goal.setLocked(false);
        goal.setSubmitted(false);
        goal.setStatus(GoalStatus.DRAFT);
        goal = goalRepository.save(goal);
        User admin = userService.findUser(adminId);
        auditService.log("GOAL", goalId, "UNLOCKED", admin, "Goal unlocked by admin");
        return EntityMapper.toGoalResponse(goal, true);
    }

    public Goal findGoal(Long id) {
        return goalRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Goal not found: " + id));
    }

    private void validateEmployeeOwnership(Goal goal, Long employeeId) {
        if (!goal.getEmployee().getId().equals(employeeId)) {
            throw new BusinessException("Not authorized to modify this goal");
        }
    }
}
