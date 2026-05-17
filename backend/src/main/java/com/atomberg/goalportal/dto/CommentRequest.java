package com.atomberg.goalportal.dto;

import com.atomberg.goalportal.entity.enums.CommentType;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class CommentRequest {
    @NotBlank(message = "Content is required")
    private String content;
    private CommentType commentType = CommentType.GENERAL;
}
