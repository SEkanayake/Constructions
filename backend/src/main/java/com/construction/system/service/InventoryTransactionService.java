package com.construction.system.service;

import com.construction.system.model.InventoryItem;
import com.construction.system.model.InventoryTransaction;
import com.construction.system.model.Project;
import com.construction.system.model.ProjectTask;
import com.construction.system.repository.InventoryRepository;
import com.construction.system.repository.InventoryTransactionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class InventoryTransactionService {

    @Autowired
    private InventoryTransactionRepository transactionRepository;

    @Autowired
    private InventoryRepository itemRepository;

    public InventoryTransaction logAllocation(InventoryItem item, ProjectTask task, int quantity, String assignedTo) {
        InventoryTransaction transaction = new InventoryTransaction();
        transaction.setInventoryItem(item);
        transaction.setProject(task.getProject());
        transaction.setTask(task);
        transaction.setQuantity(quantity);
        transaction.setTimestamp(LocalDateTime.now());
        transaction.setRecordedBy("SYSTEM");
        
        if (item.getCategory() == null) {
            transaction.setTransactionType(InventoryTransaction.TransactionType.ADJUSTED);
            transaction.setCostImpact(0.0);
        } else {
            switch (item.getCategory()) {
                case ASSET:
                case TOOL:
                    // Assets/Tools are allocated, stock remains but is reserved
                    transaction.setTransactionType(InventoryTransaction.TransactionType.ALLOCATED);
                    int currentAllocated = item.getAllocatedQuantity() != null ? item.getAllocatedQuantity() : 0;
                    item.setAllocatedQuantity(currentAllocated + quantity);
                    transaction.setCostImpact(0.0);
                    break;

                case CONSUMABLE:
                    // Consumables are destroyed/used immediately
                    transaction.setTransactionType(InventoryTransaction.TransactionType.CONSUMED);
                    item.setQuantity(item.getQuantity() - quantity);
                    transaction.setCostImpact(item.getCostPerUnit() * quantity);
                    break;

                case SEMI_CONSUMABLE:
                    transaction.setTransactionType(InventoryTransaction.TransactionType.CONSUMED);
                    item.setQuantity(item.getQuantity() - quantity);
                    if (item.getCurrentUsageCycles() != null) {
                        item.setCurrentUsageCycles(item.getCurrentUsageCycles() + quantity); 
                    } else {
                        item.setCurrentUsageCycles(quantity);
                    }
                    transaction.setCostImpact(item.getCostPerUnit() * quantity);
                    break;

                case SAFETY_EQUIPMENT:
                    transaction.setTransactionType(InventoryTransaction.TransactionType.ALLOCATED);
                    transaction.setAssignedTo(assignedTo);
                    int currentSafeAlloc = item.getAllocatedQuantity() != null ? item.getAllocatedQuantity() : 0;
                    item.setAllocatedQuantity(currentSafeAlloc + quantity);
                    transaction.setCostImpact(0.0);
                    break;
            }
        }

        itemRepository.save(item);
        return transactionRepository.save(transaction);
    }

    public void logReturn(InventoryItem item, ProjectTask task, int quantityReturned) {
        InventoryTransaction transaction = new InventoryTransaction();
        transaction.setInventoryItem(item);
        transaction.setTimestamp(LocalDateTime.now());
        transaction.setQuantity(quantityReturned);
        transaction.setRecordedBy("SYSTEM");

        if (task != null) {
            transaction.setProject(task.getProject());
            transaction.setTask(task);
        }

        transaction.setTransactionType(InventoryTransaction.TransactionType.RETURNED);

        if (item.getCategory() == InventoryItem.ItemCategory.ASSET || 
            item.getCategory() == InventoryItem.ItemCategory.TOOL || 
            item.getCategory() == InventoryItem.ItemCategory.SAFETY_EQUIPMENT) {
                
            int currentReturnAlloc = item.getAllocatedQuantity() != null ? item.getAllocatedQuantity() : 0;
            item.setAllocatedQuantity(Math.max(0, currentReturnAlloc - quantityReturned));
            // In a real system, you might calculate the rental cost based on returned duration here
            // transaction.setCostImpact(rentalCost);
        } else {
             // Returning unused consumables
             item.setQuantity(item.getQuantity() + quantityReturned);
        }

        itemRepository.save(item);
        transactionRepository.save(transaction);
    }
}
