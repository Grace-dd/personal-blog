const path = require("path");
const Post = require("../models/Post");
const User = require("../models/User");
const { deleteFileIfExists } = require("../utils/fileHelpers");
const { getPostInteractionSummary } = require("../utils/interactionHelpers");
const { buildUserProfile } = require("../utils/userHelpers");

const ensureViewerAccess = (user, viewerId = null) => {
  const isOwner = viewerId && String(user._id) === String(viewerId);
  const isPrivate = user.settings?.profileVisibility === "private";

  if (isPrivate && !isOwner) {
    const error = new Error("This profile is private");
    error.statusCode = 403;
    throw error;
  }

  return { isOwner };
};

const getCurrentProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).lean();

    res.json({
      success: true,
      message: "Profile fetched successfully",
      data: buildUserProfile(user, req.user._id)
    });
  } catch (error) {
    next(error);
  }
};

const updateCurrentProfile = async (req, res, next) => {
  try {
    const { displayName, bio, username, email, avatarUrl, settings } = req.body;
    const user = await User.findById(req.user._id);

    if (!user) {
      res.status(404);
      throw new Error("User not found");
    }

    if (username && username !== user.username) {
      const usernameExists = await User.findOne({
        username,
        _id: { $ne: user._id }
      });

      if (usernameExists) {
        res.status(409);
        throw new Error("Username already exists");
      }

      user.username = username.trim();
    }

    if (email && email.toLowerCase() !== user.email) {
      const emailExists = await User.findOne({
        email: email.toLowerCase(),
        _id: { $ne: user._id }
      });

      if (emailExists) {
        res.status(409);
        throw new Error("Email already exists");
      }

      user.email = email.toLowerCase().trim();
    }

    user.displayName = displayName ?? user.displayName;
    user.bio = bio ?? user.bio;
    user.avatarUrl = avatarUrl ?? user.avatarUrl;

    if (settings) {
      user.settings = {
        ...(user.settings?.toObject?.() || {}),
        ...settings
      };
    }

    await user.save();

    res.json({
      success: true,
      message: "Profile updated successfully",
      data: buildUserProfile(user.toObject(), req.user._id)
    });
  } catch (error) {
    next(error);
  }
};

const updateCurrentPreferences = async (req, res, next) => {
  try {
    const { appearance, feedPreferences } = req.body;
    const user = await User.findById(req.user._id);

    if (!user) {
      res.status(404);
      throw new Error("User not found");
    }

    user.settings = {
      ...(user.settings?.toObject?.() || {}),
      appearance: {
        ...(user.settings?.appearance?.toObject?.() || user.settings?.appearance || {}),
        ...(appearance || {})
      },
      feedPreferences: {
        ...(user.settings?.feedPreferences?.toObject?.() || user.settings?.feedPreferences || {}),
        ...(feedPreferences || {}),
        interests: Array.isArray(feedPreferences?.interests)
          ? feedPreferences.interests.map((item) => String(item).trim()).filter(Boolean)
          : user.settings?.feedPreferences?.interests || []
      }
    };

    await user.save();

    res.json({
      success: true,
      message: "Preferences updated successfully",
      data: buildUserProfile(user.toObject(), req.user._id)
    });
  } catch (error) {
    next(error);
  }
};

const updatePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      res.status(400);
      throw new Error("Current password and new password are required");
    }

    if (newPassword.length < 6) {
      res.status(400);
      throw new Error("New password must be at least 6 characters");
    }

    const user = await User.findById(req.user._id);

    if (!user || !(await user.comparePassword(currentPassword))) {
      res.status(401);
      throw new Error("Current password is incorrect");
    }

    user.password = newPassword;
    await user.save();

    res.json({
      success: true,
      message: "Password updated successfully"
    });
  } catch (error) {
    next(error);
  }
};

const uploadAvatar = async (req, res, next) => {
  try {
    if (!req.file || !req.file.mimetype.startsWith("image/")) {
      res.status(400);
      throw new Error("Please upload a valid image file for avatar");
    }

    const user = await User.findById(req.user._id);

    if (!user) {
      res.status(404);
      throw new Error("User not found");
    }

    if (user.avatarUrl?.includes("/uploads/")) {
      const relativePath = user.avatarUrl.split("/uploads/")[1];
      if (relativePath) {
        deleteFileIfExists(path.join(__dirname, "..", "uploads", relativePath));
      }
    }

    const avatarUrl = `${req.protocol}://${req.get("host")}/uploads/images/${req.file.filename}`;
    user.avatarUrl = avatarUrl;
    await user.save();

    res.status(201).json({
      success: true,
      message: "Avatar uploaded successfully",
      data: {
        avatarUrl
      }
    });
  } catch (error) {
    next(error);
  }
};

const getUserProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).lean();

    if (!user) {
      res.status(404);
      throw new Error("User not found");
    }

    ensureViewerAccess(user, req.user?._id);

    res.json({
      success: true,
      message: "User profile fetched successfully",
      data: buildUserProfile(user, req.user?._id)
    });
  } catch (error) {
    if (error.statusCode) {
      res.status(error.statusCode);
    }
    next(error);
  }
};

const getUserContent = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).lean();

    if (!user) {
      res.status(404);
      throw new Error("User not found");
    }

    const { isOwner } = ensureViewerAccess(user, req.user?._id);
    const page = Math.max(Number.parseInt(req.query.page || "1", 10), 1);
    const limit = Math.min(
      Math.max(Number.parseInt(req.query.limit || "6", 10), 1),
      20
    );
    const status = isOwner ? req.query.status || "all" : "published";
    const query = {
      author: user._id
    };

    if (status !== "all") {
      query.status = status;
    }

    const total = await Post.countDocuments(query);
    const items = await Post.find(query)
      .populate("author", "username email")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();
    const interactionSummary = await getPostInteractionSummary(
      items.map((item) => item._id),
      req.user?._id
    );
    const enrichedItems = items.map((item) => ({
      ...item,
      interactions: interactionSummary[String(item._id)] || {
        likesCount: 0,
        commentsCount: 0,
        likedByCurrentUser: false
      }
    }));

    res.json({
      success: true,
      message: "User content fetched successfully",
      data: {
        profile: buildUserProfile(user, req.user?._id),
        items: enrichedItems,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit) || 1,
          hasNextPage: page * limit < total
        }
      }
    });
  } catch (error) {
    if (error.statusCode) {
      res.status(error.statusCode);
    }
    next(error);
  }
};

module.exports = {
  getCurrentProfile,
  updateCurrentProfile,
  updateCurrentPreferences,
  updatePassword,
  uploadAvatar,
  getUserProfile,
  getUserContent
};
