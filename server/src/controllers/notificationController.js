const Notification = require("../models/Notification");

const getNotifications = async (req, res, next) => {
  try {
    const page = Math.max(Number.parseInt(req.query.page || "1", 10), 1);
    const limit = Math.min(
      Math.max(Number.parseInt(req.query.limit || "20", 10), 1),
      50
    );
    const read = req.query.read;
    const query = { recipient: req.user._id };

    if (read === "true") {
      query.read = true;
    }

    if (read === "false") {
      query.read = false;
    }

    const total = await Notification.countDocuments(query);
    const notifications = await Notification.find(query)
      .populate("actor", "username email")
      .populate("post", "title")
      .populate("comment", "content")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();

    const unreadCount = await Notification.countDocuments({
      recipient: req.user._id,
      read: false
    });

    res.json({
      success: true,
      message: "Notifications fetched successfully",
      data: {
        items: notifications,
        unreadCount,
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

const getNotificationSummary = async (req, res, next) => {
  try {
    const unreadCount = await Notification.countDocuments({
      recipient: req.user._id,
      read: false
    });
    const latest = await Notification.find({ recipient: req.user._id })
      .populate("actor", "username email")
      .populate("post", "title")
      .sort({ createdAt: -1 })
      .limit(5)
      .lean();

    res.json({
      success: true,
      message: "Notification summary fetched successfully",
      data: {
        unreadCount,
        latest
      }
    });
  } catch (error) {
    next(error);
  }
};

const markNotificationRead = async (req, res, next) => {
  try {
    const notification = await Notification.findOneAndUpdate(
      { _id: req.params.id, recipient: req.user._id },
      { read: true },
      { new: true }
    )
      .populate("actor", "username email")
      .populate("post", "title")
      .populate("comment", "content")
      .lean();

    if (!notification) {
      res.status(404);
      throw new Error("Notification not found");
    }

    const unreadCount = await Notification.countDocuments({
      recipient: req.user._id,
      read: false
    });

    res.json({
      success: true,
      message: "Notification marked as read",
      data: {
        notification,
        unreadCount
      }
    });
  } catch (error) {
    next(error);
  }
};

const markAllNotificationsRead = async (req, res, next) => {
  try {
    await Notification.updateMany(
      { recipient: req.user._id, read: false },
      { read: true }
    );

    res.json({
      success: true,
      message: "All notifications marked as read",
      data: {
        unreadCount: 0
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getNotifications,
  getNotificationSummary,
  markNotificationRead,
  markAllNotificationsRead
};
