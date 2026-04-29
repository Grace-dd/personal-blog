const express = require("express");
const {
  getDashboardStats,
  getModerationPosts,
  moderatePost,
  getUsersForAdmin,
  updateUserRole,
  updateUserStatus,
  getAdminLogs
} = require("../controllers/adminController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect, adminOnly);

router.get("/dashboard", getDashboardStats);
router.get("/posts", getModerationPosts);
router.patch("/posts/:id/moderation", moderatePost);
router.get("/users", getUsersForAdmin);
router.patch("/users/:id/role", updateUserRole);
router.patch("/users/:id/visibility", updateUserStatus);
router.get("/logs", getAdminLogs);

module.exports = router;
