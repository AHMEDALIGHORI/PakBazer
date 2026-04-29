package com.ecommerce.config;

import com.ecommerce.model.product.*;
import com.ecommerce.model.user.Admin;
import com.ecommerce.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataSeeder implements CommandLineRunner {

    private final ProductRepository productRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public DataSeeder(ProductRepository productRepository, UserRepository userRepository,
                      PasswordEncoder passwordEncoder) {
        this.productRepository = productRepository;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        if (productRepository.count() > 0) return;

        seedAdmin();
        seedElectronics();
        seedClothing();
        seedBooks();
        seedFood();
    }

    private void seedAdmin() {
        Admin admin = new Admin();
        admin.setFirstName("Admin");
        admin.setLastName("User");
        admin.setEmail("admin@nexora.com");
        admin.setPassword(passwordEncoder.encode("admin123"));
        admin.setDepartment("Operations");
        userRepository.save(admin);
    }

    private void seedElectronics() {
        productRepository.save(makeElectronics("MacBook Pro 16\"",
                "The most powerful MacBook ever. M3 Max chip with 40-core GPU, stunning Liquid Retina XDR display, and up to 22 hours battery life.",
                2499.99, 15, "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80",
                4.9, 2341, true, "Apple", 12));

        productRepository.save(makeElectronics("iPhone 15 Pro Max",
                "Titanium design, A17 Pro chip, 48MP main camera with 5x telephoto. The most capable iPhone ever built.",
                1199.99, 40, "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=600&q=80",
                4.8, 5621, true, "Apple", 12));

        productRepository.save(makeElectronics("Sony WH-1000XM5",
                "Industry-leading noise cancellation, 30-hour battery, and exceptional audio quality with LDAC support.",
                349.99, 60, "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
                4.7, 3102, true, "Sony", 24));

        productRepository.save(makeElectronics("Samsung 4K OLED Monitor 32\"",
                "Stunning OLED panel with true blacks, 144Hz refresh rate, G-Sync compatible. Perfect for creatives and gamers.",
                699.99, 25, "https://images.unsplash.com/photo-1585792180666-f7347c490ee2?w=600&q=80",
                4.6, 892, false, "Samsung", 36));

        productRepository.save(makeElectronics("iPad Pro 13\"",
                "Breathtaking Ultra Retina XDR display, M4 chip, Apple Pencil Pro support. The ultimate creative canvas.",
                1099.99, 30, "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&q=80",
                4.8, 1542, false, "Apple", 12));
    }

    private void seedClothing() {
        productRepository.save(makeClothing("Leather Biker Jacket",
                "Premium full-grain leather jacket with quilted lining, YKK zippers, and a timeless asymmetrical design.",
                289.99, 35, "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80",
                4.8, 741, true, "M", "Matte Black", "Genuine Leather"));

        productRepository.save(makeClothing("Nike Air Max 270",
                "Iconic silhouette with the largest Air unit yet. Mesh upper for breathability and foam midsole for all-day comfort.",
                179.99, 80, "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
                4.7, 2301, true, "42", "White/Red", "Engineered Mesh"));

        productRepository.save(makeClothing("Premium Supima Cotton Tee",
                "Crafted from 100% Supima cotton — softer, stronger, and more luxurious than standard cotton.",
                49.99, 200, "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
                4.5, 1890, false, "L", "White", "100% Supima Cotton"));

        productRepository.save(makeClothing("Selvedge Slim Fit Jeans",
                "Crafted from Japanese selvedge denim. Raw, rigid, and built to develop a unique patina over time.",
                129.99, 55, "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&q=80",
                4.6, 634, false, "32", "Indigo Blue", "Japanese Selvedge Denim"));

        productRepository.save(makeClothing("Merino Wool Hoodie",
                "Ultra-fine 18.5 micron Merino wool. Naturally temperature-regulating, odor-resistant, and incredibly soft.",
                89.99, 70, "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&q=80",
                4.7, 412, false, "XL", "Charcoal Gray", "100% Merino Wool"));
    }

    private void seedBooks() {
        productRepository.save(makeBooks("Clean Code",
                "A handbook of agile software craftsmanship. Learn to write code that is readable, maintainable, and elegant.",
                44.99, 150, "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=600&q=80",
                4.8, 8921, true, "Robert C. Martin", "9780132350884", "Technology"));

        productRepository.save(makeBooks("Atomic Habits",
                "Tiny changes, remarkable results. An easy and proven way to build good habits and break bad ones.",
                28.99, 300, "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&q=80",
                4.9, 15234, true, "James Clear", "9780735211292", "Self-Help"));

        productRepository.save(makeBooks("The Pragmatic Programmer",
                "From journeyman to master. Your journey to mastery, 20th anniversary edition with new insights.",
                54.99, 90, "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600&q=80",
                4.7, 4231, false, "David Thomas & Andrew Hunt", "9780135957059", "Technology"));

        productRepository.save(makeBooks("Dune",
                "Set in the distant future, Dune tells the story of young Paul Atreides in a saga of politics, betrayal, and destiny.",
                18.99, 200, "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=600&q=80",
                4.8, 12000, false, "Frank Herbert", "9780441013593", "Science Fiction"));

        productRepository.save(makeBooks("Design Patterns",
                "Elements of reusable object-oriented software. The classic reference for the Gang of Four patterns.",
                64.99, 70, "https://images.unsplash.com/photo-1589998059171-988d887df646?w=600&q=80",
                4.6, 3421, false, "Gang of Four", "9780201633610", "Technology"));
    }

    private void seedFood() {
        productRepository.save(makeFood("Ethiopian Single-Origin Coffee",
                "Naturally processed Yirgacheffe beans. Notes of blueberry, jasmine, and dark chocolate. Medium roast.",
                34.99, 100, "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600&q=80",
                4.9, 2341, true, "2026-12-31", 5, true));

        productRepository.save(makeFood("Valrhona Dark Chocolate 70%",
                "Grand Cru single-origin dark chocolate from the Guanaja plantation. Intense, complex, and deeply satisfying.",
                24.99, 200, "https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=600&q=80",
                4.8, 1423, true, "2027-06-30", 170, true));

        productRepository.save(makeFood("Organic Matcha Powder",
                "Ceremonial-grade matcha from Uji, Japan. Vibrant green color, sweet umami flavor, and rich in antioxidants.",
                44.99, 80, "https://images.unsplash.com/photo-1536935338788-846bb9981813?w=600&q=80",
                4.7, 892, false, "2027-01-31", 3, true));

        productRepository.save(makeFood("Truffle Infused Honey",
                "Wildflower honey artisanally infused with black Périgord truffles. Pairs beautifully with aged cheese.",
                39.99, 60, "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=600&q=80",
                4.6, 342, false, "2026-09-30", 60, false));

        productRepository.save(makeFood("Himalayan Pink Salt Collection",
                "Hand-mined from the Khewra salt mines of Pakistan. Pure, mineral-rich, and naturally pink.",
                19.99, 150, "https://images.unsplash.com/photo-1501959915551-4e8d30928317?w=600&q=80",
                4.5, 678, false, "2030-12-31", 0, false));
    }

    private Electronics makeElectronics(String name, String desc, double price, int stock,
                                         String img, double rating, int reviews, boolean featured,
                                         String brand, int warranty) {
        Electronics e = new Electronics();
        e.setName(name); e.setDescription(desc); e.setPrice(price);
        e.setStock(stock); e.setImageUrl(img); e.setRating(rating);
        e.setReviewCount(reviews); e.setFeatured(featured);
        e.setBrand(brand); e.setWarrantyMonths(warranty);
        return e;
    }

    private Clothing makeClothing(String name, String desc, double price, int stock,
                                   String img, double rating, int reviews, boolean featured,
                                   String size, String color, String material) {
        Clothing c = new Clothing();
        c.setName(name); c.setDescription(desc); c.setPrice(price);
        c.setStock(stock); c.setImageUrl(img); c.setRating(rating);
        c.setReviewCount(reviews); c.setFeatured(featured);
        c.setSize(size); c.setColor(color); c.setMaterial(material);
        return c;
    }

    private Books makeBooks(String name, String desc, double price, int stock,
                             String img, double rating, int reviews, boolean featured,
                             String author, String isbn, String genre) {
        Books b = new Books();
        b.setName(name); b.setDescription(desc); b.setPrice(price);
        b.setStock(stock); b.setImageUrl(img); b.setRating(rating);
        b.setReviewCount(reviews); b.setFeatured(featured);
        b.setAuthor(author); b.setIsbn(isbn); b.setGenre(genre);
        return b;
    }

    private Food makeFood(String name, String desc, double price, int stock,
                           String img, double rating, int reviews, boolean featured,
                           String expiry, int calories, boolean organic) {
        Food f = new Food();
        f.setName(name); f.setDescription(desc); f.setPrice(price);
        f.setStock(stock); f.setImageUrl(img); f.setRating(rating);
        f.setReviewCount(reviews); f.setFeatured(featured);
        f.setExpiryDate(expiry); f.setCalories(calories); f.setOrganic(organic);
        return f;
    }
}
