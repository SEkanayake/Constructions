package com.construction.system.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name = "project_estimations")
public class ProjectEstimation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "project_id")
    @JsonIgnore
    private Project project;

    // Costs
    private Double materialCost; // Auto-calculated usually, but can be overridden or snapshotted
    private Double laborCost;
    private Double equipmentCost;
    private Double transportCost;
    private Double miscellaneousCost;
    private Double taxRate; // e.g., 0.15 for 15%

    public Double getTotalCost() {
        double subtotal = (materialCost != null ? materialCost : 0) +
                         (laborCost != null ? laborCost : 0) +
                         (equipmentCost != null ? equipmentCost : 0) +
                         (transportCost != null ? transportCost : 0) +
                         (miscellaneousCost != null ? miscellaneousCost : 0);
        
        double tax = subtotal * (taxRate != null ? taxRate : 0);
        return subtotal + tax;
    }
}
