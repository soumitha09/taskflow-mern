// File: backend/controllers/taskController.js

const Task = require("../models/Task");
const mongoose = require("mongoose");
// @desc   Create a new task
// @route  POST /api/tasks
const createTask = async (req, res, next) => {
  try {
    const { title, description, priority, deadline } = req.body;

    // Reject past deadlines when CREATING a task
    if (deadline) {
      const deadlineDate = new Date(deadline);
      if (isNaN(deadlineDate.getTime())) {
        return res.status(400).json({ message: "Deadline is not a valid date" });
      }
      const today = new Date();
      today.setHours(0, 0, 0, 0); // start of today
      if (deadlineDate < today) {
        return res.status(400).json({ message: "Deadline cannot be in the past" });
      }
    }

    const task = await Task.create({ title, description, priority, deadline });
    res.status(201).json(task);
  } catch (error) {
    next(error); // pass the error to the error handler (we add it in Step 9)
  }
};

// @desc   Get all tasks (newest first). Optional filters: ?status=&priority=&search=
// @route  GET /api/tasks
const getTasks = async (req, res, next) => {
  try {
    const { status, priority, search } = req.query;
    const filter = {};

    if (status) {
      if (!["Pending", "Completed"].includes(status)) {
        return res.status(400).json({ message: "Status must be Pending or Completed" });
      }
      filter.status = status;
    }

    if (priority) {
      if (!["Low", "Medium", "High"].includes(priority)) {
        return res.status(400).json({ message: "Priority must be Low, Medium or High" });
      }
      filter.priority = priority;
    }

    if (search && search.trim()) {
      // Escape special characters so the search text is treated as plain text
      const escaped = search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.$or = [
        { title: { $regex: escaped, $options: "i" } },
        { description: { $regex: escaped, $options: "i" } },
      ];
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.status(200).json(tasks);
  } catch (error) {
    next(error);
  }
};

// Helper: checks that an id looks like a valid MongoDB id
const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// @desc   Get one task by id
// @route  GET /api/tasks/:id
const getTaskById = async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: "Invalid task id" });
    }
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }
    res.status(200).json(task);
  } catch (error) {
    next(error);
  }
};

// @desc   Update a task
// @route  PUT /api/tasks/:id
const updateTask = async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: "Invalid task id" });
    }

    // Only allow these fields to be changed
    const { title, description, priority, deadline, status } = req.body;

    // Check the deadline is a valid date (past dates ARE allowed when editing)
    if (deadline) {
      const deadlineDate = new Date(deadline);
      if (isNaN(deadlineDate.getTime())) {
        return res.status(400).json({ message: "Deadline is not a valid date" });
      }
    }

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { title, description, priority, deadline, status },
      { returnDocument: "after", runValidators: true } // return the updated task and apply schema rules
    );

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }
    res.status(200).json(task);
  } catch (error) {
    next(error);
  }
};

// @desc   Delete a task
// @route  DELETE /api/tasks/:id
const deleteTask = async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: "Invalid task id" });
    }
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }
    res.status(200).json({ message: "Task deleted successfully" });
  } catch (error) {
    next(error);
  }
};

module.exports = { createTask, getTasks, getTaskById, updateTask, deleteTask };