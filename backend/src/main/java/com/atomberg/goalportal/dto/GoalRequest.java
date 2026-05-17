package com.atomberg.goalportal.dto;

import com.atomberg.goalportal.entity.enums.UnitOfMeasurement;
import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class GoalRequest {
    @NotBlank(message = "Thrust area is required")
    private String thrustArea;

    @NotBlank(message = "Title is required")
    private String title;

    private String description;

    @NotNull(message = "Unit of measurement is required")
    private UnitOfMeasurement unitOfMeasurement;

    @NotBlank(message = "Target is required")
    private String target;

    @NotNull(message = "Weightage is required")
    @Min(value = 10, message = "Minimum weightage per goal is 10%")
    @Max(value = 100, message = "Maximum weightage per goal is 100%")
    private Integer weightage;
}
