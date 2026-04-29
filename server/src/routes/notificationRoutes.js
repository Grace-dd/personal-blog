const express = require("express");
const {
  getNotifications,
  getNotificationSummary,
  markNotificationRead,
  markAllNotificationsRead
} = require("../controllers/notificationController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, getNotifications);
router.get("/summary", protect, getNotificationSummary);
router.patch("/read-all", protect, markAllNotificationsRead);
router.patch("/:id/read", protect, markNotificationRead);

module.exports = router;
