package com.ecommerce.observer;

import com.ecommerce.model.order.Order;
import org.springframework.stereotype.Component;

@Component
public class EmailNotifier implements OrderObserver {

    @Override
    public void onOrderPlaced(Order order) {
        System.out.println("Email sent to " + order.getUser().getEmail()
                + " for order #" + order.getId());
    }
}
