const jwt = require("jsonwebtoken");
const User = require("../models/User");
const getEnv = require("../config/env");
const {
  initSSE,
  userClients,
  postClients,
  registerClient,
  sendUserEvent,
  sendPostEvent
} = require("../utils/realtime");

const env = getEnv();

const streamEvents = async (req, res, next) => {
  try {
    const token = req.query.token;
    const postId = req.query.postId;

    let userId = null;

    if (token) {
      const decoded = jwt.verify(token, env.JWT_SECRET);
      const user = await User.findById(decoded.userId).select("_id");
      if (user) {
        userId = String(user._id);
      }
    }

    initSSE(res);

    const cleanups = [];

    if (userId) {
      cleanups.push(registerClient(userClients, userId, res));
      sendUserEvent(userId, "stream:ready", { scope: "user", userId });
    }

    if (postId) {
      cleanups.push(registerClient(postClients, postId, res));
      sendPostEvent(postId, "stream:ready", { scope: "post", postId });
    }

    const keepAlive = setInterval(() => {
      res.write("event: ping\ndata: {}\n\n");
    }, 25000);

    req.on("close", () => {
      clearInterval(keepAlive);
      cleanups.forEach((cleanup) => cleanup());
      res.end();
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  streamEvents
};
