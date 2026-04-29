package com.ecommerce.model.product;

import jakarta.persistence.*;

@Entity
@DiscriminatorValue("CLOTHING")
public class Clothing extends Product {

    private String size;
    private String color;
    private String material;

    @Override
    public double calculateDiscount() {
        return getPrice() * 0.10;
    }

    @Override
    public String getCategoryLabel() { return "Clothing"; }

    @Override
    public String getCategory() { return "CLOTHING"; }

    public String getSize() { return size; }
    public void setSize(String size) { this.size = size; }
    public String getColor() { return color; }
    public void setColor(String color) { this.color = color; }
    public String getMaterial() { return material; }
    public void setMaterial(String material) { this.material = material; }
}
