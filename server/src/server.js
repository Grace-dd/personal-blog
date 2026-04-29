require("dotenv").config();

const app = require("./app");
const { connectDB } = require("./config/db");
const getEnv = require("./config/env");

const env = getEnv();
const PORT = env.PORT;
let server;

const startServer = async () => {
  try {
    await connectDB();
    server = app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    if (error.message.includes("ECONNREFUSED")) {
      console.error(
        "Failed to start server: Cannot connect to MongoDB at 127.0.0.1:27017. Please start MongoDB or update MONGODB_URI in server/.env"
      );
    } else {
      console.error("Failed to start server:", error.message);
    }
    process.exit(1);
  }
};

const shutdown = (signal) => {
  console.log(`${signal} received, shutting down gracefully...`);

  if (!server) {
    process.exit(0);
    return;
  }

  server.close(() => {
    process.exit(0);
  });
};

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

startServer();
