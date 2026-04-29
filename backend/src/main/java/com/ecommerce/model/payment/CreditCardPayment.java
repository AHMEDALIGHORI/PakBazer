package com.ecommerce.model.payment;

public class CreditCardPayment implements Payment {

    private final String cardNumber;

    public CreditCardPayment(String cardNumber) {
        this.cardNumber = cardNumber;
    }

    @Override
    public boolean processPayment(double amount) {
        return amount > 0;
    }

    @Override
    public String getPaymentDescription() {
        return "Credit Card ending in " + cardNumber.substring(cardNumber.length() - 4);
    }

    @Override
    public PaymentMethod getMethod() {
        return PaymentMethod.CREDIT_CARD;
    }
}
