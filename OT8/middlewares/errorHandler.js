const errorHandler = (err, req, res, next) => {
  const status = err.status || 500;
  const message = err.message || "Ocorreu um erro interno no servidor.";

  console.error(err);

  res.status(status).json({
    status,
    message,
  });
};

module.exports = errorHandler;
