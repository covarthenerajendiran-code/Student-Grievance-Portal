const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// Get All Students
router.get('/', async (req, res) => {
    try {
        const students = await Student.find();
        res.status(200).json(students);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Register Student
router.post('/register', async (req, res) => {
    try {
        const student = new Student(req.body);
        await student.save();

        res.status(201).json({
            message: 'Student registered successfully!',
            student
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;