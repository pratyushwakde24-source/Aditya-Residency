const mongoose = require('mongoose');
const Admin = require('./models/Admin');
require('dotenv').config();

const seedAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/aditya-residency');
        console.log('✅ Connected to MongoDB');

        const existingAdmin = await Admin.findOne({ username: 'admin' });
        if (existingAdmin) {
            console.log('ℹ️ Admin user already exists');
        } else {
            const admin = new Admin({
                username: 'admin',
                password: 'password123'
            });
            await admin.save();
            console.log('✅ Default admin user created (admin / password123)');
        }
        process.exit();
    } catch (error) {
        console.error('❌ Seeding error:', error);
        process.exit(1);
    }
};

seedAdmin();
