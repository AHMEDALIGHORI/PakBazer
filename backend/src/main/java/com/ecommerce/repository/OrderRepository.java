package com.ecommerce.repository;

import com.ecommerce.model.order.Order;
import com.ecommerce.model.user.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByUserOrderByCreatedAtDesc(User user);
}
