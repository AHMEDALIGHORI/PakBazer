package com.ecommerce.repository;

import com.ecommerce.model.product.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

public interface ProductRepository extends JpaRepository<Product, Long> {
    @Query(value = "SELECT * FROM products WHERE dtype = ?1", nativeQuery = true)
    List<Product> findByDtype(String dtype);

    List<Product> findByFeaturedTrue();

    @Query("SELECT p FROM Product p WHERE LOWER(p.name) LIKE LOWER(CONCAT('%', ?1, '%'))")
    List<Product> searchByName(String keyword);
}
