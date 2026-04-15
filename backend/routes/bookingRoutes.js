const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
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

// POST /api/bookings (Public)
router.post('/', async (req, res) => {
    try {
        const booking = new Booking(req.body);
        await booking.save();
        res.status(201).json({ message: 'Booking request sent successfully', booking });
    } catch (error) {
        res.status(400).json({ message: 'Error creating booking', error: error.message });
    }
});

// GET /api/bookings (Admin)
router.get('/', isAdmin, async (req, res) => {
    try {
        const bookings = await Booking.find().sort({ createdAt: -1 });
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// PATCH /api/bookings/:id (Admin)
router.patch('/:id', isAdmin, async (req, res) => {
    try {
        const { status } = req.body;
        const booking = await Booking.findByIdAndUpdate(req.params.id, { status }, { new: true });
        if (!booking) return res.status(404).json({ message: 'Booking not found' });
        res.json(booking);
    } catch (error) {
        res.status(400).json({ message: 'Error updating booking', error: error.message });
    }
});

// DELETE /api/bookings/:id (Admin)
router.delete('/:id', isAdmin, async (req, res) => {
    try {
        const booking = await Booking.findByIdAndDelete(req.params.id);
        if (!booking) return res.status(404).json({ message: 'Booking not found' });
        res.json({ message: 'Booking deleted' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

module.exports = router;
