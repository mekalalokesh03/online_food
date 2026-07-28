package com.example.backend.controller;

import com.example.backend.entity.CartItem;
import com.example.backend.repository.CartRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin(origins = "*")
public class CartController {

    private final CartRepository cartRepository;

    public CartController(CartRepository cartRepository) {
        this.cartRepository = cartRepository;
    }

    @GetMapping
    public List<CartItem> getCart(@RequestParam(defaultValue = "guest@foodhub.com") String userEmail) {
        return cartRepository.findByUserEmail(userEmail);
    }

    @PostMapping
    public CartItem addToCart(@RequestBody CartItem item) {
        return cartRepository.save(item);
    }

    @DeleteMapping("/{id}")
    public void removeFromCart(@PathVariable Long id) {
        cartRepository.deleteById(id);
    }

    @DeleteMapping("/clear")
    public void clearCart(@RequestParam(defaultValue = "guest@foodhub.com") String userEmail) {
        cartRepository.deleteByUserEmail(userEmail);
    }
}
