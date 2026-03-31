package com.construction.system.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "task_materials")
@Data
public class TaskMaterial {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "task_id")
    @JsonIgnore
    private ProjectTask task;

    @ManyToOne
    @JoinColumn(name = "inventory_item_id")
    private InventoryItem inventoryItem;

    private int quantityRequired;
    
    private java.time.LocalDateTime allocationStartDate;
    private java.time.LocalDateTime allocationEndDate; // Set when returned
}
