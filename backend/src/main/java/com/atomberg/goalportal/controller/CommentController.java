package com.atomberg.goalportal.controller;

import com.atomberg.goalportal.dto.CommentRequest;
import com.atomberg.goalportal.dto.CommentResponse;
import com.atomberg.goalportal.service.CommentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/comments")
@RequiredArgsConstructor
public class CommentController {
    private final CommentService commentService;

    @GetMapping("/goal/{goalId}")
    public ResponseEntity<List<CommentResponse>> getByGoal(@PathVariable Long goalId) {
        return ResponseEntity.ok(commentService.getByGoal(goalId));
    }

    @PostMapping("/goal/{goalId}")
    public ResponseEntity<CommentResponse> add(
            @PathVariable Long goalId,
            @RequestParam Long authorId,
            @Valid @RequestBody CommentRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(commentService.add(goalId, authorId, request));
    }
}
