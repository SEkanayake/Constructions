package com.construction.system.controller;

import com.construction.system.model.InventoryTransaction;
import com.construction.system.repository.InventoryTransactionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/inventory-transactions")
@CrossOrigin(origins = "http://localhost:5173")
public class InventoryTransactionController {

    @Autowired
    private InventoryTransactionRepository transactionRepository;

    @GetMapping
    public List<InventoryTransaction> getAllTransactions() {
        return transactionRepository.findAll();
    }

    @GetMapping("/project/{projectId}")
    public List<InventoryTransaction> getTransactionsByProject(@PathVariable Long projectId) {
        return transactionRepository.findByProjectId(projectId);
    }
    
    @GetMapping("/item/{itemId}")
    public List<InventoryTransaction> getTransactionsByItem(@PathVariable Long itemId) {
        return transactionRepository.findByInventoryItemId(itemId);
    }
    
    // Summary endpoint for total material/asset cost of a project
    @GetMapping("/project/{projectId}/cost-summary")
    public Double getProjectMaterialCost(@PathVariable Long projectId) {
        List<InventoryTransaction> transactions = transactionRepository.findByProjectId(projectId);
        return transactions.stream()
                .filter(t -> t.getTransactionType() == InventoryTransaction.TransactionType.CONSUMED)
                .mapToDouble(InventoryTransaction::getCostImpact)
                .sum();
    }
}
