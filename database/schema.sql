-- Real Estate Website Database Schema
-- Beginner-friendly SQL for creating tables

-- Create database (uncomment if you need to create the database)
-- CREATE DATABASE IF NOT EXISTS real_estate_db;
-- USE real_estate_db;

-- Properties table - Stores all property listings
CREATE TABLE IF NOT EXISTS properties (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    type VARCHAR(50) NOT NULL, -- apartment, villa, office, land
    status VARCHAR(50) NOT NULL, -- sale, rent
    price DECIMAL(15, 2) NOT NULL,
    location VARCHAR(255) NOT NULL,
    bedrooms INT,
    bathrooms INT,
    area DECIMAL(10, 2), -- in square feet
    image VARCHAR(500), -- image URL
    featured BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Contact messages table - Stores contact form submissions
CREATE TABLE IF NOT EXISTS contact_messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Property inquiries table - Stores property inquiry submissions
CREATE TABLE IF NOT EXISTS property_inquiries (
    id INT AUTO_INCREMENT PRIMARY KEY,
    property_id INT NOT NULL,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    message TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (property_id) REFERENCES properties(id) ON DELETE CASCADE
);

-- Insert sample data for testing
INSERT INTO properties (title, description, type, status, price, location, bedrooms, bathrooms, area, image, featured) VALUES
('Luxury Apartment in South Delhi', 'Beautiful 3 BHK apartment with modern amenities in prime location.', 'apartment', 'sale', 25000000, 'South Delhi', 3, 2, 1800, 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800', TRUE),
('Premium Villa with Garden', 'Spacious 4 BHK villa with private garden and parking.', 'villa', 'sale', 50000000, 'South Delhi', 4, 3, 3500, 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800', TRUE),
('Modern Office Space', 'Fully furnished office space in business district.', 'office', 'rent', 150000, 'South Delhi', NULL, 2, 2500, 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800', FALSE),
('Prime Land for Sale', 'Commercial land in prime location, ready for development.', 'land', 'sale', 100000000, 'South Delhi', NULL, NULL, 10000, 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=800', FALSE),
('2 BHK Apartment for Rent', 'Cozy apartment with balcony and parking.', 'apartment', 'rent', 35000, 'South Delhi', 2, 2, 1200, 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800', TRUE),
('Luxury Penthouse', 'Stunning penthouse with city views and rooftop access.', 'apartment', 'sale', 75000000, 'South Delhi', 5, 4, 4500, 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=800', TRUE);

