package com.atomberg.goalportal.controller;

import com.atomberg.goalportal.dto.DashboardAnalyticsResponse;
import com.atomberg.goalportal.service.AnalyticsService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/analytics")
@RequiredArgsConstructor
public class AnalyticsController {
    private final AnalyticsService analyticsService;

    @GetMapping("/dashboard")
    public ResponseEntity<DashboardAnalyticsResponse> getDashboard() {
        return ResponseEntity.ok(analyticsService.getAnalytics());
    }
}
