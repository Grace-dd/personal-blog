const errorHandler = (err, req, res, next) => {
  const statusCode = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;
  const isProduction = process.env.NODE_ENV === "production";

  res.status(statusCode).json({
    success: false,
    message: err.message || "Server Error",
    ...(isProduction
      ? {}
      : {
          stack: err.stack
        })
  });
};

module.exports = { errorHandler };
