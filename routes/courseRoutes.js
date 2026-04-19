const express = require('express');
const router = express.Router();
const Course = require('../models/courseSchema');

// CREATE - Add a new course
router.post('/courses', async (req, res) => {
    try {
        const { title, description, instructorName, price, category } = req.body;

        // Validate required fields
        if (!title || !description || !instructorName || price === undefined || !category) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required: title, description, instructorName, price, category'
            });
        }

        // Create a new course
        const newCourse = await Course.create({
            title,
            description,
            instructorName,
            price,
            category,
            enrolledStudents: 0
        });

        res.status(201).json({
            success: true,
            message: 'Course created successfully',
            data: newCourse
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error creating course',
            error: error.message
        });
    }
});

// READ - Get all courses
router.get('/courses', async (req, res) => {
    try {
        const courses = await Course.find();

        if (courses.length === 0) {
            return res.status(200).json({
                success: true,
                message: 'No courses found',
                data: []
            });
        }

        res.status(200).json({
            success: true,
            message: `Found ${courses.length} course(s)`,
            data: courses
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching courses',
            error: error.message
        });
    }
});

// READ - Get a single course by ID
router.get('/courses/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const course = await Course.findById(id);

        if (!course) {
            return res.status(404).json({
                success: false,
                message: 'Course not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Course found',
            data: course
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching course',
            error: error.message
        });
    }
});

// UPDATE - Update a course by ID
router.put('/courses/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = req.body;

        // Find and update the course
        const updatedCourse = await Course.findByIdAndUpdate(
            id,
            updateData,
            { new: true, runValidators: true }
        );

        if (!updatedCourse) {
            return res.status(404).json({
                success: false,
                message: 'Course not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Course updated successfully',
            data: updatedCourse
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error updating course',
            error: error.message
        });
    }
});

// DELETE - Delete a course by ID
router.delete('/courses/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const deletedCourse = await Course.findByIdAndDelete(id);

        if (!deletedCourse) {
            return res.status(404).json({
                success: false,
                message: 'Course not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Course deleted successfully',
            data: deletedCourse
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error deleting course',
            error: error.message
        });
    }
});

// BONUS - Get courses by category
router.get('/courses/category/:category', async (req, res) => {
    try {
        const { category } = req.params;

        const courses = await Course.find({ category });

        if (courses.length === 0) {
            return res.status(200).json({
                success: true,
                message: `No courses found in category: ${category}`,
                data: []
            });
        }

        res.status(200).json({
            success: true,
            message: `Found ${courses.length} course(s) in ${category}`,
            data: courses
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching courses by category',
            error: error.message
        });
    }
});

// BONUS - Enroll a student (increment enrolledStudents)
router.post('/courses/:id/enroll', async (req, res) => {
    try {
        const { id } = req.params;

        const updatedCourse = await Course.findByIdAndUpdate(
            id,
            { $inc: { enrolledStudents: 1 } },
            { new: true }
        );

        if (!updatedCourse) {
            return res.status(404).json({
                success: false,
                message: 'Course not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Student enrolled successfully',
            data: updatedCourse
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error enrolling student',
            error: error.message
        });
    }
});

module.exports = router;
