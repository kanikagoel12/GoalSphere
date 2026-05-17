package com.atomberg.goalportal.dto;

import lombok.Builder;
import lombok.Data;

import java.util.List;
import java.util.Map;

@Data
@Builder
public class DashboardAnalyticsResponse {
    private double goalCompletionPercent;
    private long totalGoals;
    private long approvedGoals;
    private long pendingApprovals;
    private long pendingCheckins;
    private List<QuarterlyTrend> quarterlyTrends;
    private List<TeamPerformance> teamPerformance;
    private List<StatusCount> statusDistribution;
    private List<HeatmapItem> heatmap;

    @Data
    @Builder
    public static class QuarterlyTrend {
        private String quarter;
        private long onTrack;
        private long completed;
        private long notStarted;
    }

    @Data
    @Builder
    public static class TeamPerformance {
        private String employeeName;
        private long totalGoals;
        private long completedCheckins;
        private double completionRate;
    }

    @Data
    @Builder
    public static class StatusCount {
        private String status;
        private long count;
    }

    @Data
    @Builder
    public static class HeatmapItem {
        private String department;
        private String metric;
        private double value;
    }
}
