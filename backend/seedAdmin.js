const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const connectDB = require('./config/db');

dotenv.config();

const seedAdmin = async () => {
  try {
    await connectDB();

    const adminEmail = 'admin@campus.com';
    const adminPassword = 'Admin@123';

    let admin = await User.findOne({ email: adminEmail });

    if (!admin) {
      admin = new User({
        name: 'Admin',
        email: adminEmail,
        password: adminPassword,
        role: 'admin'
      });
      await admin.save();
      console.log('✅ Admin account seeded successfully: admin@campus.com');
    } else {
      admin.name = 'Admin';
      admin.role = 'admin';
      admin.password = adminPassword; // Triggers bcrypt hashing in pre-save hook
      await admin.save();
      console.log('✅ Admin account updated/verified successfully: admin@campus.com');
    }

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding admin account:', error.message);
    process.exit(1);
  }
};

seedAdmin();
