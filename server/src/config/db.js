import mongoose from 'mongoose';

let isConnected = false;

export const connectDB = async () => {
  if (isConnected) return mongoose.connection;
  if (!process.env.MONGO_URI) throw new Error('MONGO_URI is missing');

  await mongoose.connect(process.env.MONGO_URI);
  isConnected = true;
  console.log('MongoDB connected');
  return mongoose.connection;
};
