package com.atomberg.goalportal.controller;

import com.atomberg.goalportal.dto.*;
import com.atomberg.goalportal.service.GoalService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/goals")
@RequiredArgsConstructor
public class GoalController {
    private final GoalService goalService;

    @GetMapping
    public ResponseEntity<List<GoalResponse>> getAll() {
        return ResponseEntity.ok(goalService.getAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<GoalResponse> getById(@PathVariable Long id) {
        return ResponseEntity.ok(goalService.getById(id));
    }

    @GetMapping("/employee/{employeeId}")
    public ResponseEntity<List<GoalResponse>> getByEmployee(@PathVariable Long employeeId) {
        return ResponseEntity.ok(goalService.getByEmployee(employeeId));
    }

    @GetMapping("/manager/{managerId}")
    public ResponseEntity<List<GoalResponse>> getByManager(@PathVariable Long managerId) {
        return ResponseEntity.ok(goalService.getByManager(managerId));
    }

    @PostMapping("/employee/{employeeId}")
    public ResponseEntity<GoalResponse> create(
            @PathVariable Long employeeId,
            @Valid @RequestBody GoalRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(goalService.create(employeeId, request));
    }

    @PutMapping("/{id}/employee/{employeeId}")
    public ResponseEntity<GoalResponse> update(
            @PathVariable Long id,
            @PathVariable Long employeeId,
            @Valid @RequestBody GoalRequest request) {
        return ResponseEntity.ok(goalService.update(id, employeeId, request));
    }

    @DeleteMapping("/{id}/employee/{employeeId}")
    public ResponseEntity<Void> delete(@PathVariable Long id, @PathVariable Long employeeId) {
        goalService.delete(id, employeeId);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/employee/{employeeId}/submit")
    public ResponseEntity<List<GoalResponse>> submit(@PathVariable Long employeeId) {
        return ResponseEntity.ok(goalService.submitGoals(employeeId));
    }

    @PatchMapping("/{id}/approve")
    public ResponseEntity<GoalResponse> approve(
            @PathVariable Long id,
            @RequestParam Long managerId,
            @Valid @RequestBody ApprovalRequest request) {
        return ResponseEntity.ok(goalService.approve(id, managerId, request));
    }

    @PatchMapping("/{id}/unlock")
    public ResponseEntity<GoalResponse> unlock(
            @PathVariable Long id,
            @RequestParam Long adminId) {
        return ResponseEntity.ok(goalService.unlockGoal(id, adminId));
    }
}
