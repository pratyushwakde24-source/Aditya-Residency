const express = require('express');
const router = express.Router();
const Message = require('../models/Message');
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

// POST /api/contact (Public)
router.post('/', async (req, res) => {
    try {
        const message = new Message(req.body);
        await message.save();
        res.status(201).json({ message: 'Message sent successfully', message });
    } catch (error) {
        res.status(400).json({ message: 'Error sending message', error: error.message });
    }
});

// GET /api/contact (Admin)
router.get('/', isAdmin, async (req, res) => {
    try {
        const messages = await Message.find().sort({ createdAt: -1 });
        res.json(messages);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// PATCH /api/contact/:id (Admin)
router.patch('/:id', isAdmin, async (req, res) => {
    try {
        const { read } = req.body;
        const message = await Message.findByIdAndUpdate(req.params.id, { read }, { new: true });
        if (!message) return res.status(404).json({ message: 'Message not found' });
        res.json(message);
    } catch (error) {
        res.status(400).json({ message: 'Error updating message', error: error.message });
    }
});

module.exports = router;
