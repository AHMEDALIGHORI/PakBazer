package com.ecommerce.controller;

import com.ecommerce.dto.*;
import com.ecommerce.model.order.Order;
import com.ecommerce.service.OrderService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping("/place")
    public ResponseEntity<ApiResponse<Order>> placeOrder(@AuthenticationPrincipal UserDetails userDetails,
                                                          @RequestBody OrderRequest request) {
        try {
            Order order = orderService.placeOrder(userDetails.getUsername(), request);
            return ResponseEntity.ok(ApiResponse.ok("Order placed successfully", order));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @GetMapping("/my")
    public ResponseEntity<ApiResponse<List<Order>>> getMyOrders(@AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(ApiResponse.ok(orderService.getUserOrders(userDetails.getUsername())));
    }
}
