const dotenv = require('dotenv');
const User = require('./models/User');
const connectDB = require('./config/db');

dotenv.config();

const updateAdminName = async () => {
  try {
    await connectDB();
    const result = await User.updateOne(
      { email: 'admin@campus.com' },
      { $set: { name: 'Admin' } }
    );
    console.log('Update result:', result);

    const updatedUser = await User.findOne({ email: 'admin@campus.com' });
    console.log('Updated Admin Document:', {
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      role: updatedUser.role,
      passwordHashed: updatedUser.password.substring(0, 15) + '...'
    });

    process.exit(0);
  } catch (error) {
    console.error('Error updating admin name:', error.message);
    process.exit(1);
  }
};

updateAdminName();
