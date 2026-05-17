package com.atomberg.goalportal.repository;

import com.atomberg.goalportal.entity.Comment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CommentRepository extends JpaRepository<Comment, Long> {
    List<Comment> findByGoalIdOrderByCreatedAtDesc(Long goalId);
}
