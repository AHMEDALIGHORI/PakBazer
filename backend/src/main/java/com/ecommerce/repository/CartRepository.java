package com.ecommerce.repository;

import com.ecommerce.model.cart.Cart;
import com.ecommerce.model.user.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface CartRepository extends JpaRepository<Cart, Long> {
    Optional<Cart> findByUser(User user);
}
