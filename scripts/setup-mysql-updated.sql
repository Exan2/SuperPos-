-- SuperPOS MySQL Database Setup Script (Updated)
-- Run this script to set up the database for SuperPOS with full functionality

-- Create database
CREATE DATABASE IF NOT EXISTS superpos;
USE superpos;

-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id VARCHAR(36) PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'manager', 'cashier') NOT NULL,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    last_login TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create products table (updated structure)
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

-- Create customers table (updated structure)
CREATE TABLE IF NOT EXISTS customers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100),
    phone VARCHAR(20),
    address TEXT,
    city VARCHAR(50),
    state VARCHAR(50),
    zip_code VARCHAR(10),
    date_of_birth DATE,
    loyalty_points INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create transactions table
CREATE TABLE IF NOT EXISTS transactions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT,
    cashier_id VARCHAR(36),
    total_amount DECIMAL(10,2) NOT NULL,
    tax_amount DECIMAL(10,2) DEFAULT 0.00,
    discount_amount DECIMAL(10,2) DEFAULT 0.00,
    payment_method ENUM('cash', 'card', 'mobile', 'other') NOT NULL,
    status ENUM('pending', 'completed', 'cancelled', 'refunded') DEFAULT 'completed',
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE SET NULL,
    FOREIGN KEY (cashier_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Create transaction_items table
CREATE TABLE IF NOT EXISTS transaction_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    transaction_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL,
    unit_price DECIMAL(10,2) NOT NULL,
    total_price DECIMAL(10,2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (transaction_id) REFERENCES transactions(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Create inventory_movements table
CREATE TABLE IF NOT EXISTS inventory_movements (
    id INT AUTO_INCREMENT PRIMARY KEY,
    product_id INT NOT NULL,
    movement_type ENUM('sale', 'purchase', 'adjustment', 'return') NOT NULL,
    quantity INT NOT NULL,
    reason VARCHAR(255),
    reference_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Create settings table
CREATE TABLE IF NOT EXISTS settings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    key_name VARCHAR(100) UNIQUE NOT NULL,
    value TEXT,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert default categories
INSERT INTO categories (name, description) VALUES
('Groceries', 'Food and household items'),
('Electronics', 'Electronic devices and accessories'),
('Clothing', 'Apparel and fashion items'),
('Health & Beauty', 'Health and beauty products'),
('Books', 'Books and educational materials'),
('Toys', 'Toys and games'),
('Sports', 'Sports and outdoor equipment'),
('Home & Garden', 'Home improvement and garden supplies');

-- Insert default users
INSERT INTO users (id, username, email, password, role, first_name, last_name) VALUES
('admin-001', 'admin', 'admin@superpos.com', '$2b$10$rQZ8K9vJ8K9vJ8K9vJ8K9u', 'admin', 'System', 'Administrator'),
('manager-001', 'manager', 'manager@superpos.com', '$2b$10$rQZ8K9vJ8K9vJ8K9vJ8K9u', 'manager', 'Store', 'Manager'),
('cashier-001', 'cashier', 'cashier@superpos.com', '$2b$10$rQZ8K9vJ8K9vJ8K9vJ8K9u', 'cashier', 'John', 'Doe');

-- Insert sample products
INSERT INTO products (name, barcode, price, cost, category_id, stock, min_stock, description) VALUES
('Organic Bananas', '1234567890123', 2.99, 1.50, 1, 50, 10, 'Fresh organic bananas per bunch'),
('Whole Wheat Bread', '1234567890124', 3.49, 1.75, 1, 25, 5, 'Fresh whole wheat bread loaf'),
('Organic Milk 1L', '1234567890125', 4.99, 2.50, 1, 30, 8, 'Fresh organic milk 1 liter'),
('Free Range Eggs', '1234567890126', 5.99, 3.00, 1, 24, 6, 'Free range eggs dozen'),
('Greek Yogurt', '1234567890127', 3.99, 2.00, 1, 20, 5, 'Greek yogurt 500g'),
('iPhone Charger', '1234567890128', 19.99, 8.00, 2, 15, 3, 'Lightning to USB cable'),
('Cotton T-Shirt', '1234567890129', 12.99, 5.00, 3, 40, 8, '100% cotton t-shirt'),
('Vitamin C', '1234567890130', 8.99, 4.00, 4, 35, 7, 'Vitamin C supplement 100 tablets');

-- Insert sample customers
INSERT INTO customers (first_name, last_name, email, phone, address, city, state, zip_code) VALUES
('Alice', 'Johnson', 'alice.johnson@email.com', '555-0101', '123 Main St', 'Springfield', 'IL', '62701'),
('Bob', 'Smith', 'bob.smith@email.com', '555-0102', '456 Oak Ave', 'Springfield', 'IL', '62702'),
('Carol', 'Davis', 'carol.davis@email.com', '555-0103', '789 Pine St', 'Springfield', 'IL', '62703');

-- Insert default settings
INSERT INTO settings (key_name, value, description) VALUES
('store_name', 'SuperPOS Store', 'Name of the store'),
('store_address', '123 Business St, City, State 12345', 'Store address'),
('store_phone', '(555) 123-4567', 'Store phone number'),
('tax_rate', '8.25', 'Default tax rate percentage'),
('currency', 'USD', 'Default currency'),
('receipt_footer', 'Thank you for your business!', 'Receipt footer message');

-- Create indexes for better performance
CREATE INDEX idx_products_barcode ON products(barcode);
CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_transactions_date ON transactions(created_at);
CREATE INDEX idx_transactions_customer ON transactions(customer_id);
CREATE INDEX idx_transaction_items_transaction ON transaction_items(transaction_id);
CREATE INDEX idx_inventory_movements_product ON inventory_movements(product_id);

-- Create user for the application
CREATE USER IF NOT EXISTS 'superpos'@'localhost' IDENTIFIED BY 'superpos123';
GRANT ALL PRIVILEGES ON superpos.* TO 'superpos'@'localhost';
FLUSH PRIVILEGES;

-- Show completion message
SELECT 'SuperPOS database setup completed successfully!' as message;
