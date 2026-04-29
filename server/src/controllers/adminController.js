const AdminLog = require("../models/AdminLog");
const Notification = require("../models/Notification");
const Post = require("../models/Post");
const User = require("../models/User");
const { createAdminLog } = require("../utils/adminLogHelpers");

const getDashboardStats = async (req, res, next) => {
  try {
    const [totalUsers, totalPosts, pendingPosts, approvedPosts, rejectedPosts, unreadNotifications] =
      await Promise.all([
        User.countDocuments(),
        Post.countDocuments(),
        Post.countDocuments({ moderationStatus: "pending" }),
        Post.countDocuments({ moderationStatus: "approved" }),
        Post.countDocuments({ moderationStatus: "rejected" }),
        Notification.countDocuments({ read: false })
      ]);

    const recentLogs = await AdminLog.find()
      .populate("actor", "username displayName email")
      .sort({ createdAt: -1 })
      .limit(8)
      .lean();

    res.json({
      success: true,
      message: "Admin dashboard stats fetched successfully",
      data: {
        stats: {
          totalUsers,
          totalPosts,
          pendingPosts,
          approvedPosts,
          rejectedPosts,
          unreadNotifications
        },
        recentLogs
      }
    });
  } catch (error) {
    next(error);
  }
};

const getModerationPosts = async (req, res, next) => {
  try {
    const page = Math.max(Number.parseInt(req.query.page || "1", 10), 1);
    const limit = Math.min(
      Math.max(Number.parseInt(req.query.limit || "10", 10), 1),
      30
    );
    const moderationStatus = req.query.moderationStatus || "";
    const status = req.query.status || "";
    const query = {};

    if (moderationStatus) {
      query.moderationStatus = moderationStatus;
    }

    if (status) {
      query.status = status;
    }

    const total = await Post.countDocuments(query);
    const items = await Post.find(query)
      .populate("author", "username displayName email")
      .populate("moderatedBy", "username displayName")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();

    res.json({
      success: true,
      message: "Moderation posts fetched successfully",
      data: {
        items,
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
    next(error);
  }
};

const moderatePost = async (req, res, next) => {
  try {
    const { moderationStatus, moderationNote = "" } = req.body;
    const allowed = ["pending", "approved", "rejected"];

    if (!allowed.includes(moderationStatus)) {
      res.status(400);
      throw new Error("Invalid moderation status");
    }

    const post = await Post.findById(req.params.id).populate("author", "username email");

    if (!post) {
      res.status(404);
      throw new Error("Post not found");
    }

    post.moderationStatus = moderationStatus;
    post.moderationNote = moderationNote;
    post.moderatedBy = req.user._id;
    post.moderatedAt = new Date();
    await post.save();
    await post.populate("moderatedBy", "username displayName");

    await createAdminLog({
      actor: req.user._id,
      action: `moderate_post_${moderationStatus}`,
      targetType: "post",
      targetId: post._id,
      details: {
        title: post.title,
        moderationNote
      },
      ipAddress: req.ip
    });

    res.json({
      success: true,
      message: "Post moderation updated successfully",
      data: post
    });
  } catch (error) {
    next(error);
  }
};

const getUsersForAdmin = async (req, res, next) => {
  try {
    const page = Math.max(Number.parseInt(req.query.page || "1", 10), 1);
    const limit = Math.min(
      Math.max(Number.parseInt(req.query.limit || "10", 10), 1),
      30
    );
    const q = req.query.q || "";
    const role = req.query.role || "";
    const query = {};

    if (role) {
      query.role = role;
    }

    if (q) {
      query.$or = [
        { username: { $regex: q, $options: "i" } },
        { email: { $regex: q, $options: "i" } },
        { displayName: { $regex: q, $options: "i" } }
      ];
    }

    const total = await User.countDocuments(query);
    const items = await User.find(query)
      .select("-password")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();

    res.json({
      success: true,
      message: "Users fetched successfully",
      data: {
        items,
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
    next(error);
  }
};

const updateUserRole = async (req, res, next) => {
  try {
    const { role } = req.body;

    if (!["user", "admin"].includes(role)) {
      res.status(400);
      throw new Error("Invalid user role");
    }

    const user = await User.findById(req.params.id).select("-password");

    if (!user) {
      res.status(404);
      throw new Error("User not found");
    }

    user.role = role;
    await user.save();

    await createAdminLog({
      actor: req.user._id,
      action: "update_user_role",
      targetType: "user",
      targetId: user._id,
      details: {
        username: user.username,
        role
      },
      ipAddress: req.ip
    });

    res.json({
      success: true,
      message: "User role updated successfully",
      data: user
    });
  } catch (error) {
    next(error);
  }
};

const updateUserStatus = async (req, res, next) => {
  try {
    const { profileVisibility, searchableProfile } = req.body;
    const user = await User.findById(req.params.id).select("-password");

    if (!user) {
      res.status(404);
      throw new Error("User not found");
    }

    user.settings = {
      ...(user.settings?.toObject?.() || {}),
      ...(profileVisibility ? { profileVisibility } : {}),
      ...(typeof searchableProfile === "boolean" ? { searchableProfile } : {})
    };

    await user.save();

    await createAdminLog({
      actor: req.user._id,
      action: "update_user_visibility",
      targetType: "user",
      targetId: user._id,
      details: {
        username: user.username,
        profileVisibility,
        searchableProfile
      },
      ipAddress: req.ip
    });

    res.json({
      success: true,
      message: "User visibility updated successfully",
      data: user
    });
  } catch (error) {
    next(error);
  }
};

const getAdminLogs = async (req, res, next) => {
  try {
    const page = Math.max(Number.parseInt(req.query.page || "1", 10), 1);
    const limit = Math.min(
      Math.max(Number.parseInt(req.query.limit || "20", 10), 1),
      50
    );
    const total = await AdminLog.countDocuments();
    const items = await AdminLog.find()
      .populate("actor", "username displayName email")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();

    res.json({
      success: true,
      message: "Admin logs fetched successfully",
      data: {
        items,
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
    next(error);
  }
};

module.exports = {
  getDashboardStats,
  getModerationPosts,
  moderatePost,
  getUsersForAdmin,
  updateUserRole,
  updateUserStatus,
  getAdminLogs
};
