// Backend server - Beginner friendly Node.js/Express code
// This server handles API requests and connects to SQL database

// Import required modules
const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

// Create Express app
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware - These are functions that run before your routes
app.use(cors()); // Allow frontend to make requests
app.use(express.json()); // Parse JSON data from requests
app.use(express.urlencoded({ extended: true })); // Parse form data

// Serve static files from frontend (optional - for production)
app.use(express.static(path.join(__dirname, '../frontend')));

// Database connection configuration
// These will be read from .env file or environment variables
const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'real_estate_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
};

// Create database connection pool
// A pool manages multiple database connections efficiently
let pool;

// Function to create database connection
async function createDatabaseConnection() {
    try {
        pool = mysql.createPool(dbConfig);
        console.log('✅ Database connection pool created');
        
        // Test the connection
        const connection = await pool.getConnection();
        console.log('✅ Successfully connected to database');
        connection.release();
        
        return true;
    } catch (error) {
        console.error('❌ Database connection error:', error.message);
        console.log('⚠️  Make sure your database is running and credentials are correct');
        return false;
    }
}

// Initialize database connection when server starts
createDatabaseConnection();

// API Routes

// GET /api/properties - Get all properties (with optional filters)
app.get('/api/properties', async (req, res) => {
    try {
        // Get query parameters for filtering
        const { type, status, location, featured, limit } = req.query;
        
        // Start building SQL query
        let query = 'SELECT * FROM properties WHERE 1=1';
        const params = [];
        
        // Add filters if provided
        if (type) {
            query += ' AND type = ?';
            params.push(type);
        }
        
        if (status) {
            query += ' AND status = ?';
            params.push(status);
        }
        
        if (location) {
            query += ' AND location LIKE ?';
            params.push(`%${location}%`);
        }
        
        if (featured === 'true') {
            query += ' AND featured = 1';
        }
        
        // Add limit
        if (limit) {
            query += ' LIMIT ?';
            params.push(parseInt(limit));
        } else {
            query += ' LIMIT 100'; // Default limit
        }
        
        // Execute query
        const [rows] = await pool.execute(query, params);
        
        // Send response
        res.json(rows);
    } catch (error) {
        console.error('Error fetching properties:', error);
        res.status(500).json({ error: 'Failed to fetch properties' });
    }
});

// GET /api/properties/:id - Get single property by ID
app.get('/api/properties/:id', async (req, res) => {
    try {
        const { id } = req.params;
        
        // Query database for property
        const [rows] = await pool.execute(
            'SELECT * FROM properties WHERE id = ?',
            [id]
        );
        
        if (rows.length === 0) {
            return res.status(404).json({ error: 'Property not found' });
        }
        
        res.json(rows[0]);
    } catch (error) {
        console.error('Error fetching property:', error);
        res.status(500).json({ error: 'Failed to fetch property' });
    }
});

// POST /api/contact - Handle contact form submission
app.post('/api/contact', async (req, res) => {
    try {
        const { name, email, phone, message } = req.body;
        
        // Validate required fields
        if (!name || !email || !message) {
            return res.status(400).json({ error: 'Name, email, and message are required' });
        }
        
        // Insert into database
        const [result] = await pool.execute(
            'INSERT INTO contact_messages (name, email, phone, message, created_at) VALUES (?, ?, ?, ?, NOW())',
            [name, email, phone || null, message]
        );
        
        res.json({ 
            success: true, 
            message: 'Contact message sent successfully',
            id: result.insertId 
        });
    } catch (error) {
        console.error('Error saving contact message:', error);
        res.status(500).json({ error: 'Failed to save contact message' });
    }
});

// POST /api/inquiries - Handle property inquiry
app.post('/api/inquiries', async (req, res) => {
    try {
        const { propertyId, name, email, phone, message } = req.body;
        
        // Validate required fields
        if (!propertyId || !name || !email) {
            return res.status(400).json({ error: 'Property ID, name, and email are required' });
        }
        
        // Insert into database
        const [result] = await pool.execute(
            'INSERT INTO property_inquiries (property_id, name, email, phone, message, created_at) VALUES (?, ?, ?, ?, ?, NOW())',
            [propertyId, name, email, phone || null, message || null]
        );
        
        res.json({ 
            success: true, 
            message: 'Inquiry sent successfully',
            id: result.insertId 
        });
    } catch (error) {
        console.error('Error saving inquiry:', error);
        res.status(500).json({ error: 'Failed to save inquiry' });
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Server is running' });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
    console.log(`📝 API endpoints available at http://localhost:${PORT}/api`);
    console.log(`🌐 Frontend should be served from http://localhost:${PORT}`);
});

// Handle server errors gracefully
process.on('unhandledRejection', (error) => {
    console.error('Unhandled promise rejection:', error);
});

