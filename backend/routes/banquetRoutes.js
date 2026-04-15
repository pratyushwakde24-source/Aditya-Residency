const express = require('express');
const router = express.Router();
const Banquet = require('../models/Banquet');
const jwt = require('jsonwebtoken');

// Middleware for Admin Auth
const isAdmin = async (req, res, next) => {
    const token = req.cookies.token;
    if (!token) return res.status(401).json({ message: 'Unauthorized' });
    try {
        jwt.verify(token, process.env.JWT_SECRET || 'aditya-secret');
        next();
    } catch (e) {
        res.status(401).json({ message: 'Unauthorized' });
    }
};

// POST /api/banquet (Public)
router.post('/', async (req, res) => {
    try {
        const enquiry = new Banquet(req.body);
        await enquiry.save();
        res.status(201).json({ message: 'Enquiry sent successfully', enquiry });
    } catch (error) {
        res.status(400).json({ message: 'Error sending enquiry', error: error.message });
    }
});

// GET /api/banquet (Admin)
router.get('/', isAdmin, async (req, res) => {
    try {
        const enquiries = await Banquet.find().sort({ createdAt: -1 });
        res.json(enquiries);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// PATCH /api/banquet/:id (Admin)
router.patch('/:id', isAdmin, async (req, res) => {
    try {
        const { status } = req.body;
        const enquiry = await Banquet.findByIdAndUpdate(req.params.id, { status }, { new: true });
        if (!enquiry) return res.status(404).json({ message: 'Enquiry not found' });
        res.json(enquiry);
    } catch (error) {
        res.status(400).json({ message: 'Error updating enquiry', error: error.message });
    }
});

module.exports = router;
