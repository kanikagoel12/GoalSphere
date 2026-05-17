package com.atomberg.goalportal.dto;

import com.atomberg.goalportal.entity.enums.UserRole;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class UserResponse {
    private Long id;
    private String name;
    private String email;
    private UserRole role;
    private Long managerId;
    private String department;
}
