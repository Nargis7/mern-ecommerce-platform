
const notFound = (req, res, next) => {
  const error = new Error(`Route not found: ${req.originalUrl}`);
  res.status(404);
  next(error);
};

const errorHandler = (err, req, res, next) => {
  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  // Invalid MongoDB ObjectId
  if (err.name === "CastError") {
    statusCode = 400;
  }

  // Mongoose Validation Error
  if (err.name === "ValidationError") {
    statusCode = 400;
  }

  // Duplicate MongoDB field
  if (err.code === 11000) {
    statusCode = 409;
  }

  res.status(statusCode).json({
    message: err.message || "Internal Server Error",
  });
};

module.exports = {
  notFound,
  errorHandler,
};
