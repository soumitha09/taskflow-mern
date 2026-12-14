// File: backend/models/Task.js

const mongoose = require("mongoose");

// A schema describes the shape of one task
const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true, // removes extra spaces at the start and end
      maxlength: [100, "Title cannot be more than 100 characters"],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, "Description cannot be more than 500 characters"],
      default: "",
    },
    priority: {
      type: String,
      enum: {
        values: ["Low", "Medium", "High"],
        message: "Priority must be Low, Medium or High",
      },
      default: "Medium",
    },
    deadline: {
      type: Date,
      default: null,
    },
    status: {
      type: String,
      enum: {
        values: ["Pending", "Completed"],
        message: "Status must be Pending or Completed",
      },
      default: "Pending",
    },
  },
  {
    timestamps: true, // adds createdAt and updatedAt automatically
  }
);

// Turn the schema into a model. Mongoose will use a collection called "tasks".
module.exports = mongoose.model("Task", taskSchema);