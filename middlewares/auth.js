const logger = (req, res, next) => {
  console.log(`[${new Date().toLocaleString()}] ${req.method} ${req.url}`);
  next();
};

const validarApiKey = (req, res, next) => {
  const apiKey = req.headers["x-api-key"];

  if (apiKey === "PROFE100") {
    next();
  } else {
    res.status(403).json({
      error: "API Key inválida o inexistente"
    });
  }
};

module.exports = {
  logger,
  validarApiKey
};