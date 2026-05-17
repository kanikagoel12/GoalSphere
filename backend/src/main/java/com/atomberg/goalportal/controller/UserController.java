package com.atomberg.goalportal.controller;

import com.atomberg.goalportal.dto.UserResponse;
import com.atomberg.goalportal.entity.enums.UserRole;
import com.atomberg.goalportal.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {
    private final UserService userService;

    @GetMapping
    public ResponseEntity<List<UserResponse>> getAll() {
        return ResponseEntity.ok(userService.getAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<UserResponse> getById(@PathVariable Long id) {
        return ResponseEntity.ok(userService.getById(id));
    }

    @GetMapping("/role/{role}")
    public ResponseEntity<UserResponse> getByRole(@PathVariable UserRole role) {
        return ResponseEntity.ok(userService.getByRole(role));
    }

    @GetMapping("/manager/{managerId}/team")
    public ResponseEntity<List<UserResponse>> getTeam(@PathVariable Long managerId) {
        return ResponseEntity.ok(userService.getTeamMembers(managerId));
    }
}
