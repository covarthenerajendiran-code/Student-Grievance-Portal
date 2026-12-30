const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Student Registration
router.post('/register', async (req, res) => {
    try {
        const { name, email, password, registerNumber, department, year } = req.body;

        const existingStudent = await Student.findOne({
            $or: [{ email }, { registerNumber }]
        });

        if (existingStudent) {
            return res.status(400).json({
                message: 'Email or Register Number already exists'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const student = await Student.create({
            name,
            email,
            password: hashedPassword,
            registerNumber,
            department,
            year
        });

        res.status(201).json({
            message: 'Student registered successfully!',
            student
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Student Login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        const student = await Student.findOne({ email });

        if (!student) {
            return res.status(400).json({
                message: 'Student not found'
            });
        }

        const isMatch = await bcrypt.compare(password, student.password);

        if (!isMatch) {
            return res.status(400).json({
                message: 'Invalid password'
            });
        }

        const token = jwt.sign(
            { id: student._id, role: 'Student' },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        res.status(200).json({
            message: 'Login successful!',
            token,
            student
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;