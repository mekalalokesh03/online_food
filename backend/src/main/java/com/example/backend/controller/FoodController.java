package com.example.backend.controller;

import com.example.backend.entity.Food;
import com.example.backend.repository.FoodRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/foods")
@CrossOrigin(origins = "*")
public class FoodController {

    private final FoodRepository foodRepository;

    public FoodController(FoodRepository foodRepository) {
        this.foodRepository = foodRepository;
    }

    @GetMapping
    public List<Food> getAllFoods(@RequestParam(required = false) String category, @RequestParam(required = false) String search) {
        if (category != null && !category.isEmpty() && !"all".equalsIgnoreCase(category)) {
            return foodRepository.findByCategory(category);
        }
        if (search != null && !search.isEmpty()) {
            return foodRepository.findByNameContainingIgnoreCase(search);
        }
        return foodRepository.findAll();
    }

    @GetMapping("/{id}")
    public Food getFoodById(@PathVariable Long id) {
        return foodRepository.findById(id).orElseThrow(() -> new RuntimeException("Food item not found"));
    }

    @PostMapping
    public Food createFood(@RequestBody Food food) {
        return foodRepository.save(food);
    }

    @PutMapping("/{id}")
    public Food updateFood(@PathVariable Long id, @RequestBody Food updated) {
        return foodRepository.findById(id).map(f -> {
            f.setName(updated.getName());
            f.setDescription(updated.getDescription());
            f.setPrice(updated.getPrice());
            f.setIsVeg(updated.getIsVeg());
            if (updated.getIsAvailable() != null) {
                f.setIsAvailable(updated.getIsAvailable());
            }
            f.setRating(updated.getRating());
            f.setImage(updated.getImage());
            f.setCategory(updated.getCategory());
            return foodRepository.save(f);
        }).orElseThrow(() -> new RuntimeException("Food item not found"));
    }

    @DeleteMapping("/{id}")
    public void deleteFood(@PathVariable Long id) {
        foodRepository.deleteById(id);
    }
}
