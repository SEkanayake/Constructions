package com.construction.system.service;

import com.construction.system.model.ClientOrder;
import com.construction.system.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    public List<ClientOrder> getAllOrders() {
        return orderRepository.findAll();
    }

    public ClientOrder createOrder(ClientOrder order) {
        return orderRepository.save(order);
    }

    public ClientOrder updateOrder(Long id, ClientOrder details) {
        ClientOrder order = orderRepository.findById(id).orElseThrow();
        order.setName(details.getName());
        order.setEmail(details.getEmail());
        order.setPhone(details.getPhone());
        order.setAddress(details.getAddress());
        order.setDescription(details.getDescription());
        order.setStatus(details.getStatus());
        return orderRepository.save(order);
    }

    public void deleteOrder(Long id) {
        orderRepository.deleteById(id);
    }
}
