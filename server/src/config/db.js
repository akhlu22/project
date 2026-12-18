import mongoose from 'mongoose';

export async function connectDatabase() {
  const { MONGO_URI } = process.env;
  if (!MONGO_URI) {
    throw new Error('MONGO_URI is required. Copy server/.env.example to server/.env and configure it.');
  }

  await mongoose.connect(MONGO_URI);
  console.log(`MongoDB connected: ${mongoose.connection.host}`);
}
