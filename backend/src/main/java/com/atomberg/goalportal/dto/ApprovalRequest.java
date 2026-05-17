package com.atomberg.goalportal.dto;

import com.atomberg.goalportal.entity.enums.GoalStatus;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class ApprovalRequest {
    @NotNull
    private GoalStatus status;
    private String comment;
    private String target;
    private Integer weightage;
}
