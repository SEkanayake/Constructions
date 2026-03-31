package com.construction.system.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name = "inventory_items")
public class InventoryItem {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    
    @Enumerated(EnumType.STRING)
    private ItemCategory category; 
    
    private int quantity;
    
    @Column(columnDefinition = "integer default 0")
    private Integer allocatedQuantity = 0; // Items currently reserved for tasks
    
    private String unit; // e.g., "pcs", "meters", "kg"
    private double costPerUnit;
    private Integer minStockLevel;
    
    // For SEMI_CONSUMABLE
    private Integer lifespanCycles;
    private Integer currentUsageCycles;
    
    // For SAFETY_EQUIPMENT
    private String assignedTo;

    public enum ItemCategory {
        ASSET, TOOL, CONSUMABLE, SEMI_CONSUMABLE, SAFETY_EQUIPMENT
    }
}
