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
                new Category("Ice Creams", "🍦", "https://images.unsplash.com/photo-1567206563064-6f60f4078b57?w=400"),
                new Category("Cool Drinks", "🥤", "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400")
            ));
        }

        // Seed Foods if empty
        if (foodRepository.count() == 0) {
            foodRepository.saveAll(List.of(
                // Biryani
                new Food("Special Chicken Biryani", "Fragrant basmati rice cooked with tender chicken and authentic spices.", 290.0, false, true, 4.9, "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=600", "biryani"),
                new Food("Mutton Dum Biryani", "Succulent mutton pieces layered with saffron spiced rice.", 380.0, false, true, 4.8, "https://images.unsplash.com/photo-1642821373181-696a54913e93?w=600", "biryani"),
                new Food("Paneer Butter Biryani", "Fresh cottage cheese cubes marinated in spices and dum cooked.", 250.0, true, true, 4.6, "https://images.unsplash.com/photo-1563379091339-03246963d29a?w=600", "biryani"),
                
                // Pizza
                new Food("Peppy Paneer Pizza", "Juicy paneer cubes, crisp capsicum, and red paprika with cheese.", 349.0, true, true, 4.7, "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600", "pizza"),
                new Food("Non-Veg Supreme Pizza", "Pepperoni, grilled chicken breast, spicy chicken sausage, and mushrooms.", 459.0, false, true, 4.8, "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?w=600", "pizza"),
                new Food("Margherita Cheese Pizza", "Classic tomato sauce topped with liquid cheese and fresh basil.", 249.0, true, true, 4.9, "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=600", "pizza"),
                
                // Burger
                new Food("Crispy Veg Whopper", "Flame-grilled crunchy veg patty with fresh lettuce and tomatoes.", 179.0, true, true, 4.5, "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600", "burger"),
                new Food("Chicken Double Whopper", "Two flame-grilled chicken patties layered with cheese and mayo.", 269.0, false, true, 4.8, "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=600", "burger"),
                
                // Chinese
                new Food("Schezwan Veg Noodles", "Wok-tossed noodles in spicy schezwan sauce with crisp vegetables.", 199.0, true, true, 4.6, "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=600", "chinese"),
                new Food("Chilli Paneer Gravy", "Crispy paneer cubes tossed with bell peppers and green chillies.", 239.0, true, true, 4.7, "https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?w=600", "chinese"),
                
                // Desserts
                new Food("Choco Lava Cake", "Warm chocolate cake filled with gooey molten chocolate center.", 109.0, true, true, 4.9, "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600", "dessert"),
                new Food("Double Ka Meetha", "Traditional Hyderabadi fried bread pudding dessert soaked in saffron milk.", 120.0, true, true, 4.5, "https://images.unsplash.com/photo-1587314168485-3236d6710814?w=600", "dessert"),
                
                // Ice Creams
                new Food("Belgian Chocolate Sundae", "Rich Belgian dark chocolate scoop with hot fudge sauce and chocolate curls.", 179.0, true, true, 4.9, "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600", "icecream"),
                new Food("Alphonso Mango Scoop", "Real Ratnagiri mango pulp ice cream scoop.", 119.0, true, true, 4.8, "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=600", "icecream"),
                new Food("Vanilla Bean Ice Cream", "Classic Madagascar vanilla bean ice cream scoop.", 99.0, true, true, 4.7, "https://images.unsplash.com/photo-1576506295286-5cda482453a2?w=600", "icecream"),
                new Food("Strawberry Cheesecake Slice", "Creamy strawberry cheesecake flavoured ice cream with graham cracker bits.", 159.0, true, true, 4.8, "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=600", "icecream"),
                new Food("Butterscotch Crunch Scoop", "Butterscotch ice cream loaded with crunchy caramelized praline nuts.", 129.0, true, true, 4.6, "https://images.unsplash.com/photo-1580915411954-282cb1b0d780?w=600", "icecream"),
                new Food("Cookies & Cream Delight", "Vanilla ice cream blended with crushed Oreo cookie biscuits.", 149.0, true, true, 4.9, "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=600", "icecream"),

                // Cool Drinks
                new Food("Chilled Mango Lassi", "Sweet & refreshing mango yogurt smoothie.", 90.0, true, true, 4.8, "https://images.unsplash.com/photo-1546173159-315724a31696?w=600", "drinks"),
                new Food("Iced Cold Cola", "Chilled fizzy cola cool drink served over ice.", 60.0, true, true, 4.6, "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=600", "drinks")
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
