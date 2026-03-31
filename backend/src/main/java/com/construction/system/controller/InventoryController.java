package com.construction.system.controller;

import com.construction.system.model.InventoryItem;
import com.construction.system.repository.InventoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/inventory")
@CrossOrigin(origins = "http://localhost:5173")
public class InventoryController {
    @Autowired
    private InventoryRepository inventoryRepository;

    @GetMapping
    public List<InventoryItem> getAllItems(@RequestHeader(value = "Authorization", required = false) String token) {
        // Simple auth check (in production use Spring Security)
        if (token == null || token.isEmpty()) {
            throw new RuntimeException("Unauthorized");
        }
        return inventoryRepository.findAll();
    }

    @PostMapping
    public InventoryItem createItem(@RequestBody InventoryItem item) {
        return inventoryRepository.save(item);
    }
    
    @PutMapping("/{id}")
    public InventoryItem updateItem(@PathVariable Long id, @RequestBody InventoryItem itemDetails) {
        InventoryItem item = inventoryRepository.findById(id).orElseThrow();
        item.setName(itemDetails.getName());
        item.setCategory(itemDetails.getCategory());
        item.setQuantity(itemDetails.getQuantity());
        item.setUnit(itemDetails.getUnit());
        item.setCostPerUnit(itemDetails.getCostPerUnit());
        item.setMinStockLevel(itemDetails.getMinStockLevel());
        return inventoryRepository.save(item);
    }

    @DeleteMapping("/{id}")
    public void deleteItem(@PathVariable Long id) {
        try {
            inventoryRepository.deleteById(id);
        } catch (org.springframework.dao.DataIntegrityViolationException e) {
            throw new RuntimeException("Operational Block: This item is currently allocated to one or more construction tasks and cannot be retired until all assignments are closed.");
        }
    }
}
