package com.construction.system.controller;

import com.construction.system.model.Invoice;
import com.construction.system.model.Project;
import com.construction.system.repository.InvoiceRepository;
import com.construction.system.repository.ProjectRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/finance")
@CrossOrigin(origins = "http://localhost:5173")
public class FinanceController {

    @Autowired
    private InvoiceRepository invoiceRepository;

    @Autowired
    private ProjectRepository projectRepository;

    @GetMapping("/invoices")
    public List<Invoice> getAllInvoices() {
        return invoiceRepository.findAll();
    }

    @GetMapping("/projects/{projectId}/invoices")
    public List<Invoice> getProjectInvoices(@PathVariable Long projectId) {
        return invoiceRepository.findByProjectId(projectId);
    }

    @PostMapping("/invoices")
    public Invoice createInvoice(@RequestBody Invoice invoice) {
        if (invoice.getInvoiceNumber() == null || invoice.getInvoiceNumber().isEmpty()) {
            invoice.setInvoiceNumber("INV-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        }
        if (invoice.getIssuedDate() == null) invoice.setIssuedDate(LocalDate.now());
        if (invoice.getStatus() == null) invoice.setStatus(Invoice.InvoiceStatus.PENDING);
        
        // Link project if ID is provided in transient way or handled by frontend passing full object
        // For simplicity, we assume frontend sends the project link or we handle simply here
        return invoiceRepository.save(invoice);
    }
    
    // Explicit endpoint to create invoice for a project
    @PostMapping("/projects/{projectId}/invoices")
    public Invoice createInvoiceForProject(@PathVariable Long projectId, @RequestBody Invoice invoice) {
        Project project = projectRepository.findById(projectId).orElseThrow();
        invoice.setProject(project);
        
        if (invoice.getInvoiceNumber() == null || invoice.getInvoiceNumber().isEmpty()) {
             invoice.setInvoiceNumber("INV-" + LocalDate.now().getYear() + "-" + (int)(Math.random() * 1000));
        }
        if (invoice.getIssuedDate() == null) invoice.setIssuedDate(LocalDate.now());
        if (invoice.getStatus() == null) invoice.setStatus(Invoice.InvoiceStatus.PENDING);
        
        return invoiceRepository.save(invoice);
    }

    @PutMapping("/invoices/{id}/status")
    public Invoice updateStatus(@PathVariable Long id, @RequestBody String status) {
        Invoice invoice = invoiceRepository.findById(id).orElseThrow();
        // Remove quotes if present
        String cleanStatus = status.replace("\"", "");
        invoice.setStatus(Invoice.InvoiceStatus.valueOf(cleanStatus));
        return invoiceRepository.save(invoice);
    }
}
