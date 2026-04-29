const User = require("../models/User");
const generateToken = require("../utils/generateToken");
const { buildUserProfile } = require("../utils/userHelpers");

const buildAuthResponse = (user) => ({
  success: true,
  message: "Authentication successful",
  data: {
    token: generateToken({ userId: user._id }),
    user: buildUserProfile(user, user._id)
  }
});

const registerUser = async (req, res, next) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      res.status(400);
      throw new Error("Username, email, and password are required");
    }

    const existingUser = await User.findOne({
      $or: [{ email: email.toLowerCase() }, { username }]
    });

    if (existingUser) {
      res.status(409);
      throw new Error("Username or email already exists");
    }

    const user = await User.create({ username, email, password });

    res.status(201).json({
      ...buildAuthResponse(user),
      message: "Registration successful"
    });
  } catch (error) {
    next(error);
  }
};

const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400);
      throw new Error("Email and password are required");
    }

    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user || !(await user.comparePassword(password))) {
      res.status(401);
      throw new Error("Invalid email or password");
    }

    res.json({
      ...buildAuthResponse(user),
      message: "Login successful"
    });
  } catch (error) {
    next(error);
  }
};

const getCurrentUser = async (req, res) => {
  res.json({
    success: true,
    message: "User profile fetched successfully",
    data: req.user
  });
};

module.exports = {
  registerUser,
  loginUser,
  getCurrentUser
};
