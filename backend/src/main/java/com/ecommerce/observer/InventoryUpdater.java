package com.ecommerce.observer;

import com.ecommerce.model.order.Order;
import com.ecommerce.model.order.OrderItem;
import com.ecommerce.repository.ProductRepository;
import org.springframework.stereotype.Component;

@Component
public class InventoryUpdater implements OrderObserver {

    private final ProductRepository productRepository;

    public InventoryUpdater(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    @Override
    public void onOrderPlaced(Order order) {
        for (OrderItem item : order.getItems()) {
            var product = item.getProduct();
            product.setStock(product.getStock() - item.getQuantity());
            productRepository.save(product);
        }
    }
}
