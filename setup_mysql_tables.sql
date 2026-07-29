-- =========================================================
-- FoodHub Complete MySQL Database & Tables Setup Script
-- Copy and run this script in MySQL Workbench to instantly 
-- create all tables and insert all data!
-- =========================================================

CREATE DATABASE IF NOT EXISTS foodhub_db;
USE foodhub_db;

-- 1. Drop existing tables if re-creating
DROP TABLE IF EXISTS cart_items;
DROP TABLE IF EXISTS order_items;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS foods;
DROP TABLE IF EXISTS categories;
DROP TABLE IF EXISTS users;

-- 2. Create Users Table
CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL
);

-- 3. Create Categories Table
CREATE TABLE categories (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE,
    icon VARCHAR(255),
    image VARCHAR(500)
);

-- 4. Create Foods Table
CREATE TABLE foods (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DOUBLE NOT NULL,
    is_veg BOOLEAN DEFAULT TRUE,
    is_available BOOLEAN DEFAULT TRUE,
    rating DOUBLE DEFAULT 4.5,
    image VARCHAR(500),
    category VARCHAR(255)
);

-- 5. Create Orders Table
CREATE TABLE orders (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    customer_name VARCHAR(255),
    user_email VARCHAR(255),
    phone VARCHAR(100),
    restaurant_name VARCHAR(255),
    subtotal DOUBLE DEFAULT 0.0,
    delivery_fee DOUBLE DEFAULT 0.0,
    tax DOUBLE DEFAULT 0.0,
    discount DOUBLE DEFAULT 0.0,
    total_amount DOUBLE DEFAULT 0.0,
    status VARCHAR(100) DEFAULT 'Preparing',
    delivery_address TEXT,
    payment_method VARCHAR(100) DEFAULT 'COD',
    order_date VARCHAR(255)
);

-- 6. Create Order Items Table
CREATE TABLE order_items (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255),
    price DOUBLE,
    quantity INT,
    order_id BIGINT,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
);

-- 7. Create Cart Items Table
CREATE TABLE cart_items (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    food_id BIGINT NOT NULL,
    quantity INT NOT NULL,
    user_email VARCHAR(255),
    FOREIGN KEY (food_id) REFERENCES foods(id) ON DELETE CASCADE
);

-- =========================================================
-- INSERT SEED DATA
-- =========================================================

-- Insert Users
INSERT INTO users (id, full_name, email, password, role) VALUES
(1, 'Admin Manager', 'admin@foodhub.com', '$2a$10$EblZqNptyYvcLm/VwDCVAuBjzZOI7khzdyGPBr08PpIi0na624b8.', 'ADMIN'),
(2, 'John Doe', 'user@foodhub.com', '$2a$10$EblZqNptyYvcLm/VwDCVAuBjzZOI7khzdyGPBr08PpIi0na624b8.', 'USER');

-- Insert Categories
INSERT INTO categories (id, name, icon, image) VALUES
(1, 'Biryani', '🍲', 'https://images.unsplash.com/photo-1563379091339-03246963d29a?w=400'),
(2, 'Pizza', '🍕', 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400'),
(3, 'Burger', '🍔', 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400'),
(4, 'Chinese', '🥢', 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400'),
(5, 'Desserts', '🍰', 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=400'),
(6, 'Ice Creams', '🍦', 'https://images.unsplash.com/photo-1567206563064-6f60f4078b57?w=400'),
(7, 'Cool Drinks', '🥤', 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400');

-- Insert Food Items
INSERT INTO foods (id, name, description, price, is_veg, is_available, rating, image, category) VALUES
(101, 'Special Chicken Biryani', 'Fragrant basmati rice cooked with tender chicken and authentic Hyderabadi spices.', 290.0, false, true, 4.9, 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=600', 'biryani'),
(102, 'Mutton Dum Biryani', 'Succulent mutton pieces layered with saffron spiced basmati rice.', 380.0, false, true, 4.8, 'https://images.unsplash.com/photo-1642821373181-696a54913e93?w=600', 'biryani'),
(103, 'Paneer Butter Biryani', 'Fresh cottage cheese cubes marinated in spices and dum cooked.', 250.0, true, true, 4.6, 'https://images.unsplash.com/photo-1563379091339-03246963d29a?w=600', 'biryani'),

(201, 'Peppy Paneer Pizza', 'Juicy paneer cubes, crisp capsicum, and red paprika with cheese.', 349.0, true, true, 4.7, 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600', 'pizza'),
(202, 'Non-Veg Supreme Pizza', 'Pepperoni, grilled chicken breast, spicy chicken sausage, and mushrooms.', 459.0, false, true, 4.8, 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?w=600', 'pizza'),
(203, 'Margherita Cheese Pizza', 'Classic tomato sauce topped with liquid cheese and fresh basil.', 249.0, true, true, 4.9, 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=600', 'pizza'),

(301, 'Crispy Veg Whopper', 'Flame-grilled crunchy veg patty with fresh lettuce and tomatoes.', 179.0, true, true, 4.5, 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600', 'burger'),
(302, 'Chicken Double Whopper', 'Two flame-grilled chicken patties layered with cheese and mayo.', 269.0, false, true, 4.8, 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=600', 'burger'),

(401, 'Schezwan Veg Noodles', 'Wok-tossed noodles in spicy schezwan sauce with crisp vegetables.', 199.0, true, true, 4.6, 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=600', 'chinese'),
(402, 'Chilli Paneer Gravy', 'Crispy paneer cubes tossed with bell peppers and green chillies.', 239.0, true, true, 4.7, 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?w=600', 'chinese'),

(501, 'Choco Lava Cake', 'Warm chocolate cake filled with gooey molten chocolate center.', 109.0, true, true, 4.9, 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600', 'dessert'),
(502, 'Double Ka Meetha', 'Traditional Hyderabadi fried bread pudding dessert soaked in saffron milk.', 120.0, true, true, 4.5, 'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=600', 'dessert'),

(601, 'Belgian Chocolate Sundae', 'Rich Belgian dark chocolate scoop with hot fudge sauce and chocolate curls.', 179.0, true, true, 4.9, 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600', 'icecream'),
(602, 'Alphonso Mango Scoop', 'Real Ratnagiri mango pulp ice cream scoop.', 119.0, true, true, 4.8, 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=600', 'icecream'),
(603, 'Vanilla Bean Ice Cream', 'Classic Madagascar vanilla bean ice cream scoop.', 99.0, true, true, 4.7, 'https://images.unsplash.com/photo-1576506295286-5cda482453a2?w=600', 'icecream'),
(604, 'Strawberry Cheesecake Slice', 'Creamy strawberry cheesecake flavoured ice cream with graham cracker bits.', 159.0, true, true, 4.8, 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=600', 'icecream'),
(605, 'Butterscotch Crunch Scoop', 'Butterscotch ice cream loaded with crunchy caramelized praline nuts.', 129.0, true, true, 4.6, 'https://images.unsplash.com/photo-1580915411954-282cb1b0d780?w=600', 'icecream'),
(606, 'Cookies & Cream Delight', 'Vanilla ice cream blended with crushed Oreo cookie biscuits.', 149.0, true, true, 4.9, 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=600', 'icecream'),

(701, 'Chilled Mango Lassi', 'Sweet & refreshing mango yogurt smoothie.', 90.0, true, true, 4.8, 'https://images.unsplash.com/photo-1546173159-315724a31696?w=600', 'drinks'),
(702, 'Iced Cold Cola', 'Chilled fizzy cola cool drink served over ice.', 60.0, true, true, 4.6, 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=600', 'drinks');

-- Verify setup
SHOW TABLES;
SELECT COUNT(*) AS total_foods FROM foods;
