// File: backend/server.js

// Load the settings from the .env file
require("dotenv").config();

// Import the libraries we installed
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const taskRoutes = require("./routes/taskRoutes");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");
connectDB();
// Create the Express application
const app = express();

// Middleware: code that runs on every request before our routes
app.use(cors());          // allow the React app to call this server
app.use(express.json());  // allow the server to read JSON sent in requests
app.use("/api/tasks", taskRoutes);

// A test route: when someone opens http://localhost:5000/ this runs
app.get("/", (req, res) => {
  res.json({ message: "TaskFlow API is running" });
});

// Read the port from .env (use 5000 if it's missing)
// These must come AFTER all routes
app.use(notFound);
app.use(errorHandler);
const PORT = process.env.PORT || 5000;

// Start listening for requests
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});