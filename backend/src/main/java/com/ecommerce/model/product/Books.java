package com.ecommerce.model.product;

import jakarta.persistence.*;

@Entity
@DiscriminatorValue("BOOKS")
public class Books extends Product {

    private String author;
    private String isbn;
    private String genre;

    @Override
    public double calculateDiscount() {
        return getPrice() * 0.15;
    }

    @Override
    public String getCategoryLabel() { return "Books"; }

    @Override
    public String getCategory() { return "BOOKS"; }

    public String getAuthor() { return author; }
    public void setAuthor(String author) { this.author = author; }
    public String getIsbn() { return isbn; }
    public void setIsbn(String isbn) { this.isbn = isbn; }
    public String getGenre() { return genre; }
    public void setGenre(String genre) { this.genre = genre; }
}
