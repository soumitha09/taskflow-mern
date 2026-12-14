// File: backend/config/db.js

const mongoose = require("mongoose");

// An async function: it can "wait" for slow operations like connecting to a database
const connectDB = async () => {
  try {
    // Try to connect using the address from the .env file
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected successfully");
  } catch (error) {
    // If the connection fails, show the reason and stop the program
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;