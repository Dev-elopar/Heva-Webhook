function errorHandler(err, req, res, _next) {
  console.error(`[Error] ${err.message}`, err.stack);

  res.status(500).json({
    error: 'Something went wrong. Please try again.',
  });
}

module.exports = errorHandler;
