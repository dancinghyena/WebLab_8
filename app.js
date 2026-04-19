const express = require('express');
const mongoose = require('mongoose');
const courseRoutes = require('./routes/courseRoutes');

require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware to parse JSON
app.use(express.json());

// MongoDB Connection
// Put your connection string in CourseManagementAPI/.env as DATABASE_URL="<your mongodb uri>"
const MONGODB_URI = process.env.DATABASE_URL;

if (!MONGODB_URI) {
    console.error('✗ Missing DATABASE_URL. Create a .env file (see .env.example).');
    process.exit(1);
}

mongoose.connect(MONGODB_URI)
    .then(() => {
        console.log('✓ Connected to MongoDB successfully');
    })
    .catch((error) => {
        console.error('✗ MongoDB connection error:', error.message);
    });

// Use the course routes
app.use('/api', courseRoutes);

// Home endpoint
app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Welcome to Course Management API',
        endpoints: {
            'GET /api/courses': 'Get all courses',
            'GET /api/courses/:id': 'Get a specific course',
            'GET /api/courses/category/:category': 'Get courses by category',
            'POST /api/courses': 'Create a new course',
            'PUT /api/courses/:id': 'Update a course',
            'DELETE /api/courses/:id': 'Delete a course',
            'POST /api/courses/:id/enroll': 'Enroll a student in a course'
        }
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: 'Internal Server Error',
        error: err.message
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Endpoint not found'
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`\n🚀 Server is running on http://localhost:${PORT}`);
    console.log(`\nTo test the API, use:\n`);
    console.log(`- GET  http://localhost:${PORT}/api/courses`);
    console.log(`- GET  http://localhost:${PORT}/api/courses/:id`);
    console.log(`- POST http://localhost:${PORT}/api/courses`);
    console.log(`- PUT  http://localhost:${PORT}/api/courses/:id`);
    console.log(`- DELETE http://localhost:${PORT}/api/courses/:id\n`);
});

module.exports = app;
