package com.atomberg.goalportal.dto;

import com.atomberg.goalportal.entity.enums.CheckinStatus;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class QuarterlyUpdateResponse {
    private Long id;
    private Long goalId;
    private Integer quarter;
    private String achievement;
    private String plannedValue;
    private String actualValue;
    private CheckinStatus status;
    private String managerFeedback;
    private LocalDateTime updatedAt;
}
