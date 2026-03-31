package com.construction.system.controller;

import com.construction.system.model.ClientOrder;
import com.construction.system.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "http://localhost:5173") // Allow Vite frontend
public class OrderController {

    @Autowired
    private OrderService orderService;

    @GetMapping
    public List<ClientOrder> getAllOrders(@RequestHeader(value = "Authorization", required = false) String token) {
        if (token == null || token.isEmpty()) {
            throw new RuntimeException("Unauthorized");
        }
        return orderService.getAllOrders();
    }

    @PostMapping
    public ClientOrder createOrder(@RequestBody ClientOrder order) {
        return orderService.createOrder(order);
    }

    @PutMapping("/{id}")
    public ClientOrder updateOrder(@PathVariable Long id, @RequestBody ClientOrder order) {
        return orderService.updateOrder(id, order);
    }

    @DeleteMapping("/{id}")
    public void deleteOrder(@PathVariable Long id) {
        orderService.deleteOrder(id);
    }
}
