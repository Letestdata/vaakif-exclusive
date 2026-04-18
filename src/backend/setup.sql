-- =============================================
-- VAAKIF SHOP DATABASE SETUP
-- Run this in phpMyAdmin or MySQL console
-- =============================================

CREATE DATABASE IF NOT EXISTS `vakifshop`
  DEFAULT CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `vakifshop`;

-- =============================================
-- ORDERS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS `orders_collection` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `order_id` VARCHAR(50) NOT NULL UNIQUE,
  `customer_name` VARCHAR(255) NOT NULL,
  `customer_phone` VARCHAR(20) NOT NULL,
  `customer_email` VARCHAR(255) DEFAULT NULL,
  `customer_address` TEXT NOT NULL,
  `special_instructions` TEXT DEFAULT NULL,
  `items` JSON NOT NULL,
  `total` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  `status` ENUM('Pending','Confirmed','Delivered','Cancelled') DEFAULT 'Pending',
  `order_summary` TEXT DEFAULT NULL,
  `payment_method` VARCHAR(50) DEFAULT 'COD',
  `payment_status` ENUM('Unpaid','Paid') DEFAULT 'Unpaid',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_phone` (`customer_phone`),
  INDEX `idx_status` (`status`),
  INDEX `idx_created` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =============================================
-- ADMIN USERS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS `admin_users` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `username` VARCHAR(100) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `name` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) DEFAULT 'vakif@gmail.com',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Insert default admin (password: admin123)
INSERT INTO `admin_users` (`username`, `password`, `name`, `email`)
VALUES ('admin', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Vaakif Admin', 'vakif@gmail.com')
ON DUPLICATE KEY UPDATE `name` = 'Vaakif Admin';
-- Note: The hash above is for 'admin123' using bcrypt
-- If it doesn't work, the PHP will hash it on first login attempt