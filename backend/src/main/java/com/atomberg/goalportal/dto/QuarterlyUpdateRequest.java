package com.atomberg.goalportal.dto;

import com.atomberg.goalportal.entity.enums.CheckinStatus;
import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class QuarterlyUpdateRequest {
    @NotNull(message = "Quarter is required")
    @Min(1) @Max(4)
    private Integer quarter;

    private String achievement;
    private String plannedValue;
    private String actualValue;

    @NotNull(message = "Status is required")
    private CheckinStatus status;
}
