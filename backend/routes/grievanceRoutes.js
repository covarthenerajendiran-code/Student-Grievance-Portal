const express = require('express');
const router = express.Router();

const Grievance = require('../models/Grievance');

// Submit Grievance
router.post('/submit', async (req, res) => {
    try {
        const grievance = new Grievance(req.body);

        await grievance.save();

        res.status(201).json({
            message: 'Grievance submitted successfully!',
            grievance
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// Get All Grievances
router.get('/', async (req, res) => {
    try {
        const grievances = await Grievance.find()
            .populate('studentId', 'name email registerNumber');

        res.status(200).json(grievances);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Update Grievance Status
router.put('/update/:id', async (req, res) => {
    try {
        const grievance = await Grievance.findByIdAndUpdate(
            req.params.id,
            {
                status: req.body.status,
                adminResponse: req.body.adminResponse
            },
            { new: true, runValidators: true }
        );

        if (!grievance) {
            return res.status(404).json({
                message: 'Grievance not found'
            });
        }

        res.status(200).json({
            message: 'Grievance updated successfully!',
            grievance
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

module.exports = router;