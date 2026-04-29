package com.ecommerce.model.product;

import jakarta.persistence.*;

@Entity
@DiscriminatorValue("FOOD")
public class Food extends Product {

    private String expiryDate;
    private int calories;
    private boolean organic;

    @Override
    public double calculateDiscount() {
        return 0;
    }

    @Override
    public String getCategoryLabel() { return "Food"; }

    @Override
    public String getCategory() { return "FOOD"; }

    public String getExpiryDate() { return expiryDate; }
    public void setExpiryDate(String expiryDate) { this.expiryDate = expiryDate; }
    public int getCalories() { return calories; }
    public void setCalories(int calories) { this.calories = calories; }
    public boolean isOrganic() { return organic; }
    public void setOrganic(boolean organic) { this.organic = organic; }
}
