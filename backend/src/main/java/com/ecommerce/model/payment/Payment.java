package com.ecommerce.model.payment;

public interface Payment {
    boolean processPayment(double amount);
    String getPaymentDescription();
    PaymentMethod getMethod();
}
