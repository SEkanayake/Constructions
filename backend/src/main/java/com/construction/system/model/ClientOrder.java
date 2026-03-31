package com.construction.system.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "client_orders")
public class ClientOrder {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    private String email;
    private String phone;
    private String address;

    @Column(nullable = true)
    private String contactInfo;

    @Column(nullable = true)
    private String serviceType = "GENERAL";

    @Column(length = 1000)
    private String description;

    private String status = "PENDING"; 
}
