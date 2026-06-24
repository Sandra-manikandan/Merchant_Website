package com.mmk.merchant.Controller; // Adjusted to lowercase to match standard spring scanning

import com.mmk.merchant.Model.Order;   // Adjusted to lowercase
import com.mmk.merchant.Service.OrderService; // Adjusted to lowercase
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "http://localhost:5173")
public class OrderController {

    @Autowired
    private OrderService orderService;

    @PostMapping
    public ResponseEntity<Order> placeOrder(@RequestBody Order order) {
        // Log to the terminal to explicitly confirm data reception
        System.out.println("=== Incoming Order Check ===");
        System.out.println("Customer Email: " + order.getCustomerEmail());
        System.out.println("Total Price: ₹" + order.getTotalAmount());

        return ResponseEntity.ok(orderService.createOrder(order));
    }

    @GetMapping
    public List<Order> getAllOrders() {
        return orderService.getAllOrders();
    }
}