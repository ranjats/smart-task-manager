package com.example.taskmanager.payload.response;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class DashboardStats {
    private long totalTasks;
    private long completedTasks;
    private long pendingTasks;
}
