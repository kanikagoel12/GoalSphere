package com.atomberg.goalportal.repository;

import com.atomberg.goalportal.entity.User;
import com.atomberg.goalportal.entity.enums.UserRole;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
    List<User> findByManagerId(Long managerId);
    List<User> findByRole(UserRole role);
}
