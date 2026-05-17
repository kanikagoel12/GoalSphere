package com.atomberg.goalportal.mapper;

import com.atomberg.goalportal.dto.*;
import com.atomberg.goalportal.entity.*;

import java.util.List;
import java.util.stream.Collectors;

public final class EntityMapper {

    private EntityMapper() {}

    public static UserResponse toUserResponse(User user) {
        return UserResponse.builder()
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .role(user.getRole())
                .managerId(user.getManager() != null ? user.getManager().getId() : null)
                .department(user.getDepartment())
                .build();
    }

    public static GoalResponse toGoalResponse(Goal goal, boolean includeUpdates) {
        GoalResponse.GoalResponseBuilder builder = GoalResponse.builder()
                .id(goal.getId())
                .employeeId(goal.getEmployee().getId())
                .employeeName(goal.getEmployee().getName())
                .thrustArea(goal.getThrustArea())
                .title(goal.getTitle())
                .description(goal.getDescription())
                .unitOfMeasurement(goal.getUnitOfMeasurement())
                .target(goal.getTarget())
                .weightage(goal.getWeightage())
                .status(goal.getStatus())
                .submitted(goal.getSubmitted())
                .locked(goal.getLocked())
                .managerComment(goal.getManagerComment())
                .createdAt(goal.getCreatedAt())
                .updatedAt(goal.getUpdatedAt());
        if (includeUpdates && goal.getQuarterlyUpdates() != null) {
            builder.quarterlyUpdates(goal.getQuarterlyUpdates().stream()
                    .map(EntityMapper::toQuarterlyUpdateResponse)
                    .collect(Collectors.toList()));
        }
        return builder.build();
    }

    public static QuarterlyUpdateResponse toQuarterlyUpdateResponse(QuarterlyUpdate update) {
        return QuarterlyUpdateResponse.builder()
                .id(update.getId())
                .goalId(update.getGoal().getId())
                .quarter(update.getQuarter())
                .achievement(update.getAchievement())
                .plannedValue(update.getPlannedValue())
                .actualValue(update.getActualValue())
                .status(update.getStatus())
                .managerFeedback(update.getManagerFeedback())
                .updatedAt(update.getUpdatedAt())
                .build();
    }

    public static CommentResponse toCommentResponse(Comment comment) {
        return CommentResponse.builder()
                .id(comment.getId())
                .goalId(comment.getGoal().getId())
                .authorId(comment.getAuthor().getId())
                .authorName(comment.getAuthor().getName())
                .content(comment.getContent())
                .commentType(comment.getCommentType())
                .createdAt(comment.getCreatedAt())
                .build();
    }
}
