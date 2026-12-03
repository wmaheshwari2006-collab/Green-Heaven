const express = require('express');
const router = express.Router();
const Plant = require('../models/plant');

// GET - All plants
router.get('/', async (req, res) => {
    try {
        const plants = await Plant.find();
        res.json(plants);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST - Add new plant
router.post('/', async (req, res) => {
    try {
        const plant = new Plant(req.body);
        const savedPlant = await plant.save();
        res.status(201).json(savedPlant);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// PUT - Update plant (Tumcha error cha solution)
router.put('/:id', async (req, res) => {
    try {
        const updatedPlant = await Plant.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true, runValidators: true }
        );
        if (!updatedPlant) return res.status(404).json({ message: "Plant not found" });
        res.json(updatedPlant);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});


// Delete Plant
router.delete('/:id', async (req, res) => {
    try {
        const deletedPlant = await Plant.findByIdAndDelete(
            req.params.id
        );

        if (!deletedPlant) {
            return res.status(404).json({
                message: 'Plant not found'
            });
        }

        res.json({
            message: 'Plant deleted successfully',
            deletedPlant
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

module.exports = router;