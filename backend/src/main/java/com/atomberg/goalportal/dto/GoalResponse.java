package com.atomberg.goalportal.dto;

import com.atomberg.goalportal.entity.enums.GoalStatus;
import com.atomberg.goalportal.entity.enums.UnitOfMeasurement;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
public class GoalResponse {
    private Long id;
    private Long employeeId;
    private String employeeName;
    private String thrustArea;
    private String title;
    private String description;
    private UnitOfMeasurement unitOfMeasurement;
    private String target;
    private Integer weightage;
    private GoalStatus status;
    private Boolean submitted;
    private Boolean locked;
    private String managerComment;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private List<QuarterlyUpdateResponse> quarterlyUpdates;
}
