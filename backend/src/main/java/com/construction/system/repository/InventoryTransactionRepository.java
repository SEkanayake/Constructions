package com.construction.system.repository;

import com.construction.system.model.InventoryTransaction;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface InventoryTransactionRepository extends JpaRepository<InventoryTransaction, Long> {
    List<InventoryTransaction> findByProjectId(Long projectId);
    List<InventoryTransaction> findByTaskId(Long taskId);
    List<InventoryTransaction> findByInventoryItemId(Long itemId);
}
