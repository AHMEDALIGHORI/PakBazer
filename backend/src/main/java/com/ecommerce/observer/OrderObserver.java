package com.ecommerce.observer;

import com.ecommerce.model.order.Order;

public interface OrderObserver {
    void onOrderPlaced(Order order);
}
