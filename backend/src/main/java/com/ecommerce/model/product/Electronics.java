package com.ecommerce.model.product;

import jakarta.persistence.*;

@Entity
@DiscriminatorValue("ELECTRONICS")
public class Electronics extends Product {

    private String brand;
    private int warrantyMonths;

    @Override
    public double calculateDiscount() {
        return getPrice() * 0.05;
    }

    @Override
    public String getCategoryLabel() { return "Electronics"; }

    @Override
    public String getCategory() { return "ELECTRONICS"; }

    public String getBrand() { return brand; }
    public void setBrand(String brand) { this.brand = brand; }
    public int getWarrantyMonths() { return warrantyMonths; }
    public void setWarrantyMonths(int warrantyMonths) { this.warrantyMonths = warrantyMonths; }
}
