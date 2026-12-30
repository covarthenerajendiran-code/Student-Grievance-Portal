const express = require('express');
const router = express.Router();

const Admin = require('../models/Admin');
const Grievance = require('../models/Grievance');

// Admin Login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        const admin = await Admin.findOne({ email, password });

        if (!admin) {
            return res.status(401).json({
                message: 'Invalid admin credentials'
            });
        }

        res.status(200).json({
            message: 'Admin login successful!',
            admin
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Get Dashboard Statistics
router.get('/dashboard', async (req, res) => {
    try {
        const totalStudents = await require('../models/Student').countDocuments();
        const totalGrievances = await Grievance.countDocuments();
        const pendingGrievances = await Grievance.countDocuments({
            status: 'Pending'
        });
        const resolvedGrievances = await Grievance.countDocuments({
            status: 'Resolved'
        });

        res.status(200).json({
            totalStudents,
            totalGrievances,
            pendingGrievances,
            resolvedGrievances
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;