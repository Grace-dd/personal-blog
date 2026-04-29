const mongoose = require("mongoose");
const getEnv = require("./env");

const env = getEnv();

const connectDB = async () => {
  await mongoose.connect(env.MONGODB_URI, {
    serverSelectionTimeoutMS: 5000
  });
  console.log("MongoDB connected");
};

const getDatabaseState = () => {
  const states = {
    0: "disconnected",
    1: "connected",
    2: "connecting",
    3: "disconnecting"
  };

  return states[mongoose.connection.readyState] || "unknown";
};

module.exports = { connectDB, getDatabaseState };
