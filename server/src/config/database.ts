import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ngo-management';

let isConnected = false;

export const connectDB = async () => {
  if (isConnected) {
    console.log('[v0] MongoDB already connected');
    return;
  }

  try {
    await mongoose.connect(MONGODB_URI);
    isConnected = true;
    console.log('[v0] MongoDB connected successfully');
  } catch (error) {
    console.error('[v0] MongoDB connection error:', error);
    throw new Error('Database connection failed');
  }
};

export const disconnectDB = async () => {
  if (!isConnected) {
    return;
  }

  try {
    await mongoose.disconnect();
    isConnected = false;
    console.log('[v0] MongoDB disconnected');
  } catch (error) {
    console.error('[v0] MongoDB disconnection error:', error);
  }
};
