-- FoodHub SQL Initial Data Seed Script (MySQL Compatible)

INSERT IGNORE INTO categories (id, name, icon, image) VALUES
(1, 'Biryani', '🍲', 'https://images.unsplash.com/photo-1563379091339-03246963d29a?w=400'),
(2, 'Pizza', '🍕', 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400'),
(3, 'Burger', '🍔', 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400'),
(4, 'Chinese', '🥢', 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400'),
(5, 'Desserts', '🍰', 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=400'),
(6, 'Cool Drinks', '🥤', 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400');

INSERT IGNORE INTO foods (id, name, description, price, is_veg, is_available, rating, image, category) VALUES
(101, 'Special Chicken Biryani', 'Fragrant basmati rice cooked with tender chicken and authentic spices.', 290.0, false, true, 4.9, 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=600', 'biryani'),
(102, 'Mutton Dum Biryani', 'Succulent mutton pieces layered with saffron spiced rice.', 380.0, false, true, 4.8, 'https://images.unsplash.com/photo-1642821373181-696a54913e93?w=600', 'biryani'),
(201, 'Peppy Paneer Pizza', 'Juicy paneer cubes, crisp capsicum, and red paprika with cheese.', 349.0, true, true, 4.7, 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600', 'pizza'),
(301, 'Crispy Veg Whopper', 'Flame-grilled crunchy veg patty with fresh lettuce and tomatoes.', 179.0, true, true, 4.5, 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600', 'burger'),
(401, 'Schezwan Veg Noodles', 'Wok-tossed noodles in spicy schezwan sauce with crisp vegetables.', 199.0, true, true, 4.6, 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=600', 'chinese'),
(501, 'Choco Lava Cake', 'Warm chocolate cake filled with gooey molten chocolate center.', 109.0, true, true, 4.9, 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600', 'dessert'),
(601, 'Chilled Mango Lassi', 'Sweet & refreshing mango yogurt smoothie.', 90.0, true, true, 4.8, 'https://images.unsplash.com/photo-1546173159-315724a31696?w=600', 'drinks');
