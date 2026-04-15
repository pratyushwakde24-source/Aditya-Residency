const mongoose = require('mongoose');

const banquetSchema = new mongoose.Schema({
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true },
    eventType: { type: String, required: true },
    date: { type: Date, required: true },
    guestCount: { type: Number, required: true },
    message: { type: String },
    status: { type: String, enum: ['pending', 'responded', 'completed'], default: 'pending' },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Banquet', banquetSchema);
