package com.ecommerce.model.payment;

public class PayPalPayment implements Payment {

    private final String email;

    public PayPalPayment(String email) {
        this.email = email;
    }

    @Override
    public boolean processPayment(double amount) {
        return amount > 0 && email != null && email.contains("@");
    }

    @Override
    public String getPaymentDescription() {
        return "PayPal account: " + email;
    }

    @Override
    public PaymentMethod getMethod() {
        return PaymentMethod.PAYPAL;
    }
}
