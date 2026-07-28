package com.example.backend.config;

import com.example.backend.entity.Category;
import com.example.backend.entity.Food;
import com.example.backend.entity.Role;
import com.example.backend.entity.User;
import com.example.backend.repository.CategoryRepository;
import com.example.backend.repository.FoodRepository;
import com.example.backend.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    private final CategoryRepository categoryRepository;
    private final FoodRepository foodRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(CategoryRepository categoryRepository,
                           FoodRepository foodRepository,
                           UserRepository userRepository,
                           PasswordEncoder passwordEncoder) {
        this.categoryRepository = categoryRepository;
        this.foodRepository = foodRepository;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) throws Exception {
        // Seed Categories if empty
        if (categoryRepository.count() == 0) {
            categoryRepository.saveAll(List.of(
                new Category("Biryani", "🍲", "https://images.unsplash.com/photo-1563379091339-03246963d29a?w=400"),
                new Category("Pizza", "🍕", "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400"),
                new Category("Burger", "🍔", "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400"),
                new Category("Chinese", "🥢", "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400"),
                new Category("Desserts", "🍰", "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=400"),
                new Category("Cool Drinks", "🥤", "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400")
            ));
        }

        // Seed Foods if empty
        if (foodRepository.count() == 0) {
            foodRepository.saveAll(List.of(
                new Food("Special Chicken Biryani", "Fragrant basmati rice cooked with tender chicken and authentic spices.", 290.0, false, true, 4.9, "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=600", "biryani"),
                new Food("Mutton Dum Biryani", "Succulent mutton pieces layered with saffron spiced rice.", 380.0, false, true, 4.8, "https://images.unsplash.com/photo-1642821373181-696a54913e93?w=600", "biryani"),
                new Food("Peppy Paneer Pizza", "Juicy paneer cubes, crisp capsicum, and red paprika with cheese.", 349.0, true, true, 4.7, "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600", "pizza"),
                new Food("Crispy Veg Whopper", "Flame-grilled crunchy veg patty with fresh lettuce and tomatoes.", 179.0, true, true, 4.5, "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600", "burger"),
                new Food("Schezwan Veg Noodles", "Wok-tossed noodles in spicy schezwan sauce with crisp vegetables.", 199.0, true, true, 4.6, "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=600", "chinese"),
                new Food("Choco Lava Cake", "Warm chocolate cake filled with gooey molten chocolate center.", 109.0, true, true, 4.9, "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600", "dessert"),
                new Food("Chilled Mango Lassi", "Sweet & refreshing mango yogurt smoothie.", 90.0, true, true, 4.8, "https://images.unsplash.com/photo-1546173159-315724a31696?w=600", "drinks")
            ));
        }

        // Seed Admin & Default User if empty
        if (userRepository.count() == 0) {
            User admin = new User();
            admin.setFullName("Admin Manager");
            admin.setEmail("admin@foodhub.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRole(Role.ADMIN);

            User user = new User();
            user.setFullName("John Doe");
            user.setEmail("user@foodhub.com");
            user.setPassword(passwordEncoder.encode("password123"));
            user.setRole(Role.USER);

            userRepository.saveAll(List.of(admin, user));
        }
    }
}
