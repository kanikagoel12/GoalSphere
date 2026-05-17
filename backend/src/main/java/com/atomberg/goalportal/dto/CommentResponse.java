package com.atomberg.goalportal.dto;

import com.atomberg.goalportal.entity.enums.CommentType;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class CommentResponse {
    private Long id;
    private Long goalId;
    private Long authorId;
    private String authorName;
    private String content;
    private CommentType commentType;
    private LocalDateTime createdAt;
}
