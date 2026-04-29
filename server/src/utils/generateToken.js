const jwt = require("jsonwebtoken");
const getEnv = require("../config/env");

const env = getEnv();

const generateToken = (payload) =>
  jwt.sign(payload, env.JWT_SECRET, {
    expiresIn: "7d"
  });

module.exports = generateToken;
