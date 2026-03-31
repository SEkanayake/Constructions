package com.construction.system.repository;

import com.construction.system.model.ClientOrder;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface OrderRepository extends JpaRepository<ClientOrder, Long> {
}
