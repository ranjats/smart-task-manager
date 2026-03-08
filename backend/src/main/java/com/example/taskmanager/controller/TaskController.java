package com.example.taskmanager.controller;

import com.example.taskmanager.model.Task;
import com.example.taskmanager.model.TaskPriority;
import com.example.taskmanager.model.TaskStatus;
import com.example.taskmanager.model.User;
import com.example.taskmanager.payload.response.DashboardStats;
import com.example.taskmanager.repository.TaskRepository;
import com.example.taskmanager.repository.UserRepository;
import com.example.taskmanager.service.UserDetailsImpl;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/tasks")
public class TaskController {

    @Autowired
    TaskRepository taskRepository;

    @Autowired
    UserRepository userRepository;

    @GetMapping
    public List<Task> getAllTasks(@AuthenticationPrincipal UserDetailsImpl userDetails,
            @RequestParam(required = false) TaskStatus status) {
        if (status != null) {
            return taskRepository.findByUserIdAndStatus(userDetails.getId(), status);
        }
        return taskRepository.findByUserId(userDetails.getId());
    }

    @PostMapping
    public Task createTask(@AuthenticationPrincipal UserDetailsImpl userDetails,
            @Valid @RequestBody Task task) {
        User user = userRepository.findById(userDetails.getId()).orElseThrow();
        task.setUser(user);
        if (task.getStatus() == null) {
            task.setStatus(TaskStatus.PENDING);
        }
        if (task.getPriority() == null) {
            task.setPriority(TaskPriority.MEDIUM);
        }
        if (task.getDueDate() == null) {
            task.setDueDate(LocalDate.now());
        }
        return taskRepository.save(task);
    }

    @PutMapping("/{id}")
    public Task updateTask(@PathVariable Long id, @RequestBody Task taskDetails) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Task not found"));

        task.setTitle(taskDetails.getTitle());
        task.setDescription(taskDetails.getDescription());
        task.setStatus(taskDetails.getStatus());
        task.setPriority(taskDetails.getPriority());
        task.setDueDate(taskDetails.getDueDate());

        return taskRepository.save(task);
    }

    @DeleteMapping("/{id}")
    public void deleteTask(@PathVariable Long id) {
        taskRepository.deleteById(id);
    }

    @GetMapping("/dashboard")
    public DashboardStats getDashboardStats(@AuthenticationPrincipal UserDetailsImpl userDetails) {
        long total = taskRepository.countByUserId(userDetails.getId());
        long completed = taskRepository.countByUserIdAndStatus(userDetails.getId(), TaskStatus.COMPLETED);
        long pending = taskRepository.countByUserIdAndStatus(userDetails.getId(), TaskStatus.PENDING);

        return new DashboardStats(total, completed, pending);
    }
}
