package com.ecommerce.controller;

import com.ecommerce.dto.*;
import com.ecommerce.model.cart.Cart;
import com.ecommerce.service.CartService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart")
public class CartController {

    private final CartService cartService;

    public CartController(CartService cartService) {
        this.cartService = cartService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<Cart>> getCart(@AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(ApiResponse.ok(cartService.getOrCreateCart(userDetails.getUsername())));
    }

    @PostMapping("/add")
    public ResponseEntity<ApiResponse<Cart>> addToCart(@AuthenticationPrincipal UserDetails userDetails,
                                                        @RequestBody CartItemRequest request) {
        try {
            Cart cart = cartService.addToCart(userDetails.getUsername(), request);
            return ResponseEntity.ok(ApiResponse.ok("Item added to cart", cart));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @DeleteMapping("/remove/{itemId}")
    public ResponseEntity<ApiResponse<Cart>> removeFromCart(@AuthenticationPrincipal UserDetails userDetails,
                                                             @PathVariable Long itemId) {
        Cart cart = cartService.removeFromCart(userDetails.getUsername(), itemId);
        return ResponseEntity.ok(ApiResponse.ok("Item removed", cart));
    }

    @PutMapping("/update/{itemId}")
    public ResponseEntity<ApiResponse<Cart>> updateQuantity(@AuthenticationPrincipal UserDetails userDetails,
                                                             @PathVariable Long itemId,
                                                             @RequestParam int quantity) {
        Cart cart = cartService.updateQuantity(userDetails.getUsername(), itemId, quantity);
        return ResponseEntity.ok(ApiResponse.ok("Cart updated", cart));
    }
}
