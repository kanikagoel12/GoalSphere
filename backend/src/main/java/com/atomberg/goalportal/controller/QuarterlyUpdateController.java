package com.atomberg.goalportal.controller;

import com.atomberg.goalportal.dto.QuarterlyUpdateRequest;
import com.atomberg.goalportal.dto.QuarterlyUpdateResponse;
import com.atomberg.goalportal.service.QuarterlyUpdateService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/quarterly-updates")
@RequiredArgsConstructor
public class QuarterlyUpdateController {
    private final QuarterlyUpdateService quarterlyUpdateService;

    @GetMapping("/goal/{goalId}")
    public ResponseEntity<List<QuarterlyUpdateResponse>> getByGoal(@PathVariable Long goalId) {
        return ResponseEntity.ok(quarterlyUpdateService.getByGoal(goalId));
    }

    @PutMapping("/goal/{goalId}/employee/{employeeId}")
    public ResponseEntity<QuarterlyUpdateResponse> upsert(
            @PathVariable Long goalId,
            @PathVariable Long employeeId,
            @Valid @RequestBody QuarterlyUpdateRequest request) {
        return ResponseEntity.ok(quarterlyUpdateService.upsert(goalId, employeeId, request));
    }

    @PatchMapping("/{id}/feedback")
    public ResponseEntity<QuarterlyUpdateResponse> addFeedback(
            @PathVariable Long id,
            @RequestParam Long managerId,
            @RequestBody Map<String, String> body) {
        return ResponseEntity.ok(quarterlyUpdateService.addManagerFeedback(id, managerId, body.get("feedback")));
    }
}
