package com.atomberg.goalportal.service;

import com.atomberg.goalportal.dto.CommentRequest;
import com.atomberg.goalportal.dto.CommentResponse;
import com.atomberg.goalportal.entity.Comment;
import com.atomberg.goalportal.entity.Goal;
import com.atomberg.goalportal.entity.User;
import com.atomberg.goalportal.mapper.EntityMapper;
import com.atomberg.goalportal.repository.CommentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CommentService {
    private final CommentRepository commentRepository;
    private final GoalService goalService;
    private final UserService userService;

    public List<CommentResponse> getByGoal(Long goalId) {
        return commentRepository.findByGoalIdOrderByCreatedAtDesc(goalId).stream()
                .map(EntityMapper::toCommentResponse)
                .collect(Collectors.toList());
    }

    @Transactional
    public CommentResponse add(Long goalId, Long authorId, CommentRequest request) {
        Goal goal = goalService.findGoal(goalId);
        User author = userService.findUser(authorId);
        Comment comment = Comment.builder()
                .goal(goal)
                .author(author)
                .content(request.getContent())
                .commentType(request.getCommentType())
                .build();
        comment = commentRepository.save(comment);
        return EntityMapper.toCommentResponse(comment);
    }
}
