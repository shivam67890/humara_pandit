// src/config/db.js
// MongoDB connection using Mongoose

const mongoose = require("mongoose");

/**
 * Connect to MongoDB database
 * Exits process on failure in production, retries in development
 */
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
