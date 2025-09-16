-- SuperPOS MySQL Database Setup Script
-- Run this script to set up the database for SuperPOS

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

-- Create products table
CREATE TABLE IF NOT EXISTS products (
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    barcode VARCHAR(50) UNIQUE NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    cost DECIMAL(10,2) DEFAULT 0.00,
    category VARCHAR(100) NOT NULL,
    stock INT DEFAULT 0,
    min_stock INT DEFAULT 0,
    description TEXT,
    image VARCHAR(255),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create customers table
CREATE TABLE IF NOT EXISTS customers (
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(100),
    phone VARCHAR(20),
    address TEXT,
    loyalty_points INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create transactions table
CREATE TABLE IF NOT EXISTS transactions (
    id VARCHAR(36) PRIMARY KEY,
    receipt_number VARCHAR(50) UNIQUE NOT NULL,
    customer_id VARCHAR(36),
    subtotal DECIMAL(10,2) NOT NULL,
    tax DECIMAL(10,2) DEFAULT 0.00,
    discount DECIMAL(10,2) DEFAULT 0.00,
    total DECIMAL(10,2) NOT NULL,
    payment_method ENUM('cash', 'card', 'mobile') NOT NULL,
    cashier_id VARCHAR(36) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE SET NULL,
    FOREIGN KEY (cashier_id) REFERENCES users(id) ON DELETE RESTRICT
);

-- Create transaction_items table
CREATE TABLE IF NOT EXISTS transaction_items (
    id VARCHAR(36) PRIMARY KEY,
    transaction_id VARCHAR(36) NOT NULL,
    product_id VARCHAR(36) NOT NULL,
    product_name VARCHAR(255) NOT NULL,
    barcode VARCHAR(50) NOT NULL,
    quantity INT NOT NULL,
    unit_price DECIMAL(10,2) NOT NULL,
    total_price DECIMAL(10,2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (transaction_id) REFERENCES transactions(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE RESTRICT
);

-- Create inventory_movements table
CREATE TABLE IF NOT EXISTS inventory_movements (
    id VARCHAR(36) PRIMARY KEY,
    product_id VARCHAR(36) NOT NULL,
    type ENUM('in', 'out', 'adjustment') NOT NULL,
    quantity INT NOT NULL,
    reason VARCHAR(255) NOT NULL,
    reference VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_by VARCHAR(36) NOT NULL,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE RESTRICT
);

-- Create settings table
CREATE TABLE IF NOT EXISTS settings (
    id VARCHAR(36) PRIMARY KEY,
    key_name VARCHAR(100) UNIQUE NOT NULL,
    value TEXT,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert default users (passwords will be hashed by the application)
INSERT INTO users (id, username, email, password, role, first_name, last_name) VALUES
('admin-001', 'admin', 'admin@superpos.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj4J/8KzKz2O', 'admin', 'System', 'Administrator'),
('manager-001', 'manager', 'manager@superpos.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj4J/8KzKz2O', 'manager', 'Store', 'Manager'),
('cashier-001', 'cashier', 'cashier@superpos.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj4J/8KzKz2O', 'cashier', 'Store', 'Cashier');

-- Insert default settings
INSERT INTO settings (id, key_name, value, description) VALUES
('setting-001', 'store_name', 'SuperPOS Store', 'Name of the store'),
('setting-002', 'store_address', '', 'Store address'),
('setting-003', 'store_phone', '', 'Store phone number'),
('setting-004', 'tax_rate', '0.08', 'Default tax rate (8%)'),
('setting-005', 'currency', 'USD', 'Default currency'),
('setting-006', 'receipt_footer', 'Thank you for your business!', 'Receipt footer text'),
('setting-007', 'low_stock_threshold', '10', 'Default low stock threshold'),
('setting-008', 'backup_enabled', 'true', 'Enable automatic backups');

-- Insert sample products
INSERT INTO products (id, name, barcode, price, cost, category, stock, min_stock, description) VALUES
('prod-001', 'Organic Bananas', '1234567890123', 2.99, 1.50, 'Produce', 50, 10, 'Fresh organic bananas'),
('prod-002', 'Whole Milk 1L', '2345678901234', 3.49, 2.00, 'Dairy', 30, 5, 'Fresh whole milk'),
('prod-003', 'Whole Wheat Bread', '3456789012345', 2.79, 1.25, 'Bakery', 25, 8, 'Fresh whole wheat bread'),
('prod-004', 'Free Range Eggs', '4567890123456', 4.99, 2.50, 'Dairy', 20, 5, 'Free range chicken eggs'),
('prod-005', 'Greek Yogurt', '5678901234567', 5.49, 3.00, 'Dairy', 15, 5, 'Greek style yogurt'),
('prod-006', 'Chicken Breast', '6789012345678', 8.99, 5.00, 'Meat', 12, 3, 'Fresh chicken breast'),
('prod-007', 'Rice 1kg', '7890123456789', 3.99, 2.00, 'Pantry', 40, 10, 'Long grain rice'),
('prod-008', 'Olive Oil 500ml', '8901234567890', 6.99, 4.00, 'Pantry', 18, 5, 'Extra virgin olive oil');

-- Create indexes for better performance
CREATE INDEX idx_products_barcode ON products(barcode);
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_transactions_receipt ON transactions(receipt_number);
CREATE INDEX idx_transactions_cashier ON transactions(cashier_id);
CREATE INDEX idx_transactions_date ON transactions(created_at);
CREATE INDEX idx_transaction_items_transaction ON transaction_items(transaction_id);
CREATE INDEX idx_inventory_movements_product ON inventory_movements(product_id);
CREATE INDEX idx_inventory_movements_date ON inventory_movements(created_at);

-- Create user for SuperPOS application
CREATE USER IF NOT EXISTS 'superpos'@'localhost' IDENTIFIED BY 'superpos123';
GRANT ALL PRIVILEGES ON superpos.* TO 'superpos'@'localhost';
FLUSH PRIVILEGES;

-- Show success message
SELECT 'SuperPOS database setup completed successfully!' as message;
SELECT 'Default users created:' as info;
SELECT username, role, first_name, last_name FROM users;
SELECT 'Default products created:' as info;
SELECT name, barcode, price, category FROM products;
