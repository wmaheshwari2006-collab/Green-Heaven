const express = require('express');
const router = express.Router();

const Feedback = require('../models/feedback');

// GET All Feedback
router.get('/', async (req, res) => {
    try {
        const data = await Feedback.find().sort({
            date: -1
        });

        res.json(data);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

// POST New Feedback
router.post('/', async (req, res) => {
    try {
        console.log('FEEDBACK BODY:', req.body);

        const fb = await Feedback.create(req.body);

        res.status(201).json({
            success: true,
            feedback: fb
        });

    } catch (error) {
        res.status(400).json({
            error: error.message
        });
    }
});

module.exports = router;