package com.atomberg.goalportal.service;

import com.atomberg.goalportal.dto.UserResponse;
import com.atomberg.goalportal.entity.User;
import com.atomberg.goalportal.entity.enums.UserRole;
import com.atomberg.goalportal.exception.ResourceNotFoundException;
import com.atomberg.goalportal.mapper.EntityMapper;
import com.atomberg.goalportal.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class UserService {
    private final UserRepository userRepository;

    public UserResponse getById(Long id) {
        return EntityMapper.toUserResponse(findUser(id));
    }

    public UserResponse getByRole(UserRole role) {
        return userRepository.findByRole(role).stream()
                .findFirst()
                .map(EntityMapper::toUserResponse)
                .orElseThrow(() -> new ResourceNotFoundException("No user found for role: " + role));
    }

    public List<UserResponse> getAll() {
        return userRepository.findAll().stream()
                .map(EntityMapper::toUserResponse)
                .collect(Collectors.toList());
    }

    public List<UserResponse> getTeamMembers(Long managerId) {
        return userRepository.findByManagerId(managerId).stream()
                .map(EntityMapper::toUserResponse)
                .collect(Collectors.toList());
    }

    public User findUser(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + id));
    }
}
