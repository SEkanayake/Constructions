package com.construction.system.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;
import java.util.List;

@Entity
@Data
@Table(name = "projects")
public class Project {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String description;
    
    @Enumerated(EnumType.STRING)
    private ProjectStatus status; // DRAFT, APPROVED, IN_PROGRESS, ON_HOLD, COMPLETED

    private String requirement;

    private LocalDate startDate;
    private LocalDate endDate;
    private Double budget;

    // Customer Details
    private String customerName;
    private String customerContact;
    private String customerEmail;
    private String siteAddress;
    
    // Location (Map)
    private Double latitude;
    private Double longitude;

    // Optional link to original order
    private Long clientOrderId; 

    public enum ProjectStatus {
        PLANNED, DRAFT, APPROVED, IN_PROGRESS, ON_HOLD, COMPLETED
    }
}
