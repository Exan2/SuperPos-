-- Quick SuperPOS Database Setup
-- Run this in MySQL Workbench

USE superpos;

-- Create categories table if not exists
CREATE TABLE IF NOT EXISTS categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create products table if not exists
CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    barcode VARCHAR(50) UNIQUE NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    cost DECIMAL(10,2) DEFAULT 0.00,
    category_id INT,
    stock INT DEFAULT 0,
    min_stock INT DEFAULT 5,
    description TEXT,
    image VARCHAR(255),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
);

-- Insert default categories
INSERT IGNORE INTO categories (id, name, description) VALUES
(1, 'Groceries', 'Food and household items'),
(2, 'Electronics', 'Electronic devices and accessories'),
(3, 'Clothing', 'Apparel and fashion items'),
(4, 'Health & Beauty', 'Health and beauty products'),
(5, 'Books', 'Books and educational materials'),
(6, 'Toys', 'Toys and games'),
(7, 'Sports', 'Sports and outdoor equipment'),
(8, 'Home & Garden', 'Home improvement and garden supplies');

-- Insert sample products
INSERT IGNORE INTO products (id, name, barcode, price, cost, category_id, stock, min_stock, description) VALUES
(1, 'Organic Bananas', '1234567890123', 2.99, 1.50, 1, 50, 10, 'Fresh organic bananas per bunch'),
(2, 'Whole Wheat Bread', '1234567890124', 3.49, 1.75, 1, 25, 5, 'Fresh whole wheat bread loaf'),
(3, 'Organic Milk 1L', '1234567890125', 4.99, 2.50, 1, 30, 8, 'Fresh organic milk 1 liter'),
(4, 'Free Range Eggs', '1234567890126', 5.99, 3.00, 1, 24, 6, 'Free range eggs dozen'),
(5, 'Greek Yogurt', '1234567890127', 3.99, 2.00, 1, 20, 5, 'Greek yogurt 500g'),
(6, 'iPhone Charger', '1234567890128', 19.99, 8.00, 2, 15, 3, 'Lightning to USB cable'),
(7, 'Cotton T-Shirt', '1234567890129', 12.99, 5.00, 3, 40, 8, '100% cotton t-shirt'),
(8, 'Vitamin C', '1234567890130', 8.99, 4.00, 4, 35, 7, 'Vitamin C supplement 100 tablets');

SELECT 'Database setup completed successfully!' as message;
