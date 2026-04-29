package com.ecommerce.factory;

import com.ecommerce.model.product.*;

public class ProductFactory {

    public static Product createProduct(String type) {
        return switch (type.toUpperCase()) {
            case "ELECTRONICS" -> new Electronics();
            case "CLOTHING" -> new Clothing();
            case "BOOKS" -> new Books();
            case "FOOD" -> new Food();
            default -> throw new IllegalArgumentException("Unknown product type: " + type);
        };
    }
}
