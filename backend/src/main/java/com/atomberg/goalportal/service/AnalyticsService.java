package com.atomberg.goalportal.service;

import com.atomberg.goalportal.dto.DashboardAnalyticsResponse;
import com.atomberg.goalportal.entity.Goal;
import com.atomberg.goalportal.entity.QuarterlyUpdate;
import com.atomberg.goalportal.entity.User;
import com.atomberg.goalportal.entity.enums.CheckinStatus;
import com.atomberg.goalportal.entity.enums.GoalStatus;
import com.atomberg.goalportal.entity.enums.UserRole;
import com.atomberg.goalportal.repository.GoalRepository;
import com.atomberg.goalportal.repository.QuarterlyUpdateRepository;
import com.atomberg.goalportal.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AnalyticsService {
    private final GoalRepository goalRepository;
    private final QuarterlyUpdateRepository quarterlyUpdateRepository;
    private final UserRepository userRepository;

    public DashboardAnalyticsResponse getAnalytics() {
        List<Goal> allGoals = goalRepository.findAll();
        List<QuarterlyUpdate> allUpdates = quarterlyUpdateRepository.findAll();
        long total = allGoals.size();
        long approved = allGoals.stream().filter(g -> g.getStatus() == GoalStatus.APPROVED).count();
        long pendingApprovals = allGoals.stream().filter(g -> g.getStatus() == GoalStatus.SUBMITTED).count();
        long pendingCheckins = allUpdates.stream()
                .filter(u -> u.getStatus() == CheckinStatus.NOT_STARTED || u.getAchievement() == null)
                .count();

        double completionPercent = total == 0 ? 0 : (approved * 100.0 / total);

        List<DashboardAnalyticsResponse.QuarterlyTrend> trends = new ArrayList<>();
        for (int q = 1; q <= 4; q++) {
            int quarter = q;
            long onTrack = allUpdates.stream().filter(u -> u.getQuarter() == quarter && u.getStatus() == CheckinStatus.ON_TRACK).count();
            long completed = allUpdates.stream().filter(u -> u.getQuarter() == quarter && u.getStatus() == CheckinStatus.COMPLETED).count();
            long notStarted = allUpdates.stream().filter(u -> u.getQuarter() == quarter && u.getStatus() == CheckinStatus.NOT_STARTED).count();
            trends.add(DashboardAnalyticsResponse.QuarterlyTrend.builder()
                    .quarter("Q" + q)
                    .onTrack(onTrack)
                    .completed(completed)
                    .notStarted(notStarted)
                    .build());
        }

        List<User> employees = userRepository.findByRole(UserRole.EMPLOYEE);
        List<DashboardAnalyticsResponse.TeamPerformance> teamPerf = employees.stream().map(emp -> {
            List<Goal> empGoals = allGoals.stream().filter(g -> g.getEmployee().getId().equals(emp.getId())).collect(Collectors.toList());
            long empApproved = empGoals.stream().filter(g -> g.getStatus() == GoalStatus.APPROVED).count();
            long completedCheckins = allUpdates.stream()
                    .filter(u -> u.getGoal().getEmployee().getId().equals(emp.getId()) && u.getStatus() == CheckinStatus.COMPLETED)
                    .count();
            double rate = empGoals.isEmpty() ? 0 : (empApproved * 100.0 / empGoals.size());
            return DashboardAnalyticsResponse.TeamPerformance.builder()
                    .employeeName(emp.getName())
                    .totalGoals(empGoals.size())
                    .completedCheckins(completedCheckins)
                    .completionRate(rate)
                    .build();
        }).collect(Collectors.toList());

        Map<GoalStatus, Long> statusMap = allGoals.stream()
                .collect(Collectors.groupingBy(Goal::getStatus, Collectors.counting()));
        List<DashboardAnalyticsResponse.StatusCount> statusDist = statusMap.entrySet().stream()
                .map(e -> DashboardAnalyticsResponse.StatusCount.builder()
                        .status(e.getKey().name())
                        .count(e.getValue())
                        .build())
                .collect(Collectors.toList());

        Map<String, List<Goal>> byDept = allGoals.stream()
                .collect(Collectors.groupingBy(g -> g.getEmployee().getDepartment() != null ? g.getEmployee().getDepartment() : "Other"));
        List<DashboardAnalyticsResponse.HeatmapItem> heatmap = new ArrayList<>();
        byDept.forEach((dept, goals) -> {
            long deptApproved = goals.stream().filter(g -> g.getStatus() == GoalStatus.APPROVED).count();
            double rate = goals.isEmpty() ? 0 : deptApproved * 100.0 / goals.size();
            heatmap.add(DashboardAnalyticsResponse.HeatmapItem.builder()
                    .department(dept)
                    .metric("Approval Rate")
                    .value(Math.round(rate * 10) / 10.0)
                    .build());
            heatmap.add(DashboardAnalyticsResponse.HeatmapItem.builder()
                    .department(dept)
                    .metric("Goal Count")
                    .value(goals.size())
                    .build());
        });

        return DashboardAnalyticsResponse.builder()
                .goalCompletionPercent(Math.round(completionPercent * 10) / 10.0)
                .totalGoals(total)
                .approvedGoals(approved)
                .pendingApprovals(pendingApprovals)
                .pendingCheckins(pendingCheckins)
                .quarterlyTrends(trends)
                .teamPerformance(teamPerf)
                .statusDistribution(statusDist)
                .heatmap(heatmap)
                .build();
    }
}
