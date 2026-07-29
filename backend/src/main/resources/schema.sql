-- FoodHub SQL Database Schema Script (MySQL Compatible)

CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL
);

CREATE TABLE IF NOT EXISTS categories (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE,
    icon VARCHAR(255),
    image VARCHAR(500)
);

CREATE TABLE IF NOT EXISTS foods (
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

CREATE TABLE IF NOT EXISTS orders (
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

CREATE TABLE IF NOT EXISTS order_items (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255),
    price DOUBLE,
    quantity INT,
    order_id BIGINT,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS cart_items (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    food_id BIGINT NOT NULL,
    quantity INT NOT NULL,
    user_email VARCHAR(255),
    FOREIGN KEY (food_id) REFERENCES foods(id) ON DELETE CASCADE
);
