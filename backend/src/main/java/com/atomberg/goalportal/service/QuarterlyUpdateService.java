package com.atomberg.goalportal.service;

import com.atomberg.goalportal.dto.QuarterlyUpdateRequest;
import com.atomberg.goalportal.dto.QuarterlyUpdateResponse;
import com.atomberg.goalportal.entity.Goal;
import com.atomberg.goalportal.entity.QuarterlyUpdate;
import com.atomberg.goalportal.entity.User;
import com.atomberg.goalportal.entity.enums.GoalStatus;
import com.atomberg.goalportal.exception.BusinessException;
import com.atomberg.goalportal.mapper.EntityMapper;
import com.atomberg.goalportal.repository.QuarterlyUpdateRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class QuarterlyUpdateService {
    private final QuarterlyUpdateRepository quarterlyUpdateRepository;
    private final GoalService goalService;
    private final AuditService auditService;
    private final UserService userService;

    public List<QuarterlyUpdateResponse> getByGoal(Long goalId) {
        return quarterlyUpdateRepository.findByGoalId(goalId).stream()
                .map(EntityMapper::toQuarterlyUpdateResponse)
                .collect(Collectors.toList());
    }

    @Transactional
    public QuarterlyUpdateResponse upsert(Long goalId, Long employeeId, QuarterlyUpdateRequest request) {
        Goal goal = goalService.findGoal(goalId);
        if (!goal.getEmployee().getId().equals(employeeId)) {
            throw new BusinessException("Not authorized");
        }
        if (goal.getStatus() != GoalStatus.APPROVED) {
            throw new BusinessException("Check-ins only allowed for approved goals");
        }
        QuarterlyUpdate update = quarterlyUpdateRepository
                .findByGoalIdAndQuarter(goalId, request.getQuarter())
                .orElse(QuarterlyUpdate.builder().goal(goal).quarter(request.getQuarter()).build());
        update.setAchievement(request.getAchievement());
        update.setPlannedValue(request.getPlannedValue());
        update.setActualValue(request.getActualValue());
        update.setStatus(request.getStatus());
        update = quarterlyUpdateRepository.save(update);
        User employee = userService.findUser(employeeId);
        auditService.log("QUARTERLY_UPDATE", update.getId(), "UPDATED", employee, "Q" + request.getQuarter() + " check-in");
        return EntityMapper.toQuarterlyUpdateResponse(update);
    }

    @Transactional
    public QuarterlyUpdateResponse addManagerFeedback(Long updateId, Long managerId, String feedback) {
        QuarterlyUpdate update = quarterlyUpdateRepository.findById(updateId)
                .orElseThrow(() -> new BusinessException("Check-in not found"));
        Goal goal = update.getGoal();
        if (goal.getEmployee().getManager() == null || !goal.getEmployee().getManager().getId().equals(managerId)) {
            throw new BusinessException("Not authorized");
        }
        update.setManagerFeedback(feedback);
        update = quarterlyUpdateRepository.save(update);
        User manager = userService.findUser(managerId);
        auditService.log("QUARTERLY_UPDATE", updateId, "FEEDBACK", manager, feedback);
        return EntityMapper.toQuarterlyUpdateResponse(update);
    }
}
