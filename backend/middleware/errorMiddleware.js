// File: backend/middleware/errorMiddleware.js

// Runs when no route matches the URL (for example /api/hello)
const notFound = (req, res) => {
  res.status(404).json({ message: `Route not found: ${req.originalUrl}` });
};

// Runs whenever any controller calls next(error)
// Express recognises an error handler by its 4 parameters, so keep all four.
const errorHandler = (err, req, res, next) => {
  let statusCode = 500;
  let message = "Something went wrong on the server";

  if (err.name === "ValidationError") {
    // Mongoose schema rule broken (empty title, invalid priority, etc.)
    statusCode = 400;
    message = Object.values(err.errors)
      .map((e) => e.message)
      .join(", ");
  } else if (err.name === "CastError") {
    // A value has the wrong type (for example, a deadline that is not a date)
    statusCode = 400;
    message = `Invalid value for ${err.path}`;
  } else if (err.type === "entity.parse.failed") {
    // The request body was not valid JSON
    statusCode = 400;
    message = "Invalid JSON in request body";
  } else {
    // Unknown error: log it in the terminal so we can debug it
    console.error(err);
  }

  res.status(statusCode).json({ message });
};

module.exports = { notFound, errorHandler };