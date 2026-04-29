require("dotenv").config();

const requiredVariables = ["MONGODB_URI", "JWT_SECRET"];

const getEnv = () => {
  const {
    NODE_ENV = "development",
    PORT = "5000",
    MONGODB_URI,
    JWT_SECRET,
    CLIENT_URL = "http://localhost:5173"
  } = process.env;

  const missing = requiredVariables.filter((key) => !process.env[key]);

  if (missing.length) {
    throw new Error(
      `Missing required environment variables: ${missing.join(", ")}`
    );
  }

  const clientOrigins = CLIENT_URL.split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

  return {
    NODE_ENV,
    PORT: Number(PORT) || 5000,
    MONGODB_URI,
    JWT_SECRET,
    CLIENT_URL,
    clientOrigins
  };
};

module.exports = getEnv;
