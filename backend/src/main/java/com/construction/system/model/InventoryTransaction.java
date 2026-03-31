package com.construction.system.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Data
@Table(name = "inventory_transactions")
public class InventoryTransaction {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "inventory_item_id")
    private InventoryItem inventoryItem;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "project_id")
    private Project project;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "task_id")
    private ProjectTask task;

    @Enumerated(EnumType.STRING)
    private TransactionType transactionType;

    private int quantity;
    
    // Value of the transaction (e.g. quantity * unitCost)
    private double costImpact;

    private LocalDateTime timestamp;

    private String recordedBy; // e.g. "SYSTEM" or a username
    
    // Optional: for Safety Equipment or assigned Tools
    private String assignedTo;

    public enum TransactionType {
        ALLOCATED,    // Reserved for a task (Assets/Tools)
        CONSUMED,     // Used up in a task (Consumables)
        RETURNED,     // Released back to available stock (Assets/Tools)
        ADJUSTED,     // Manual audit correction
        RESTOCKED     // New purchase added
    }
}
