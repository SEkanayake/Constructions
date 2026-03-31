package com.construction.system.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name = "project_tasks")
public class ProjectTask {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String description;

    @Enumerated(EnumType.STRING)
    private TaskStatus status; // TODO, IN_PROGRESS, DONE

    @ManyToOne
    @JoinColumn(name = "project_id")
    @JsonIgnore // Prevent infinite recursion
    private Project project;

    public enum TaskStatus {
        TODO, IN_PROGRESS, DONE
    }
}
