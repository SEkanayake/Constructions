package com.construction.system.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;

@Entity
@Data
@Table(name = "invoices")
public class Invoice {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String invoiceNumber; // e.g., INV-2024-001
    private Double amount;
    private LocalDate issuedDate;
    private LocalDate dueDate;

    @Enumerated(EnumType.STRING)
    private InvoiceStatus status; // PENDING, PAID, OVERDUE

    @ManyToOne
    @JoinColumn(name = "project_id")
    private Project project;

    public enum InvoiceStatus {
        PENDING, PAID, OVERDUE, CANCELLED
    }
}
