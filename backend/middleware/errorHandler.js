const errorHandler = (error, req, res, next) => {
  console.error(error.message);
  let statusCode = error.statusCode || 500;

  if (error.name === "MulterError") {
    statusCode = error.code === "LIMIT_FILE_SIZE" ? 413 : 400;
  } else if (error.name === "ValidationError" || error.name === "CastError") {
    statusCode = 400;
  } else if (error.code === 11000) {
    statusCode = 409;
  }

  res.status(statusCode).json({
    success: false,
    message: error.message || "Internal Server Error",
  });
};

export default errorHandler;
