const mongoose = require('mongoose');

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/munchmate';

  try {
    if (!process.env.MONGO_URI) {
      console.warn('MONGO_URI not set, using fallback local MongoDB URI.');
    }
    await mongoose.connect(mongoUri);
    console.log('MongoDB connected');
  } catch (err) {
    console.error('MongoDB error:', err.message);
    console.error('Set MONGO_URI in backend/.env or start a local MongoDB instance.');
    process.exit(1);
  }
};

module.exports = connectDB;
