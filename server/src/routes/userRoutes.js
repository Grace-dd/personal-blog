const express = require("express");
const {
  getCurrentProfile,
  updateCurrentProfile,
  updateCurrentPreferences,
  updatePassword,
  uploadAvatar,
  getUserProfile,
  getUserContent
} = require("../controllers/userController");
const { protect, optionalAuth } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const router = express.Router();

router.get("/me/profile", protect, getCurrentProfile);
router.put("/me/profile", protect, updateCurrentProfile);
router.patch("/me/preferences", protect, updateCurrentPreferences);
router.patch("/me/password", protect, updatePassword);
router.post("/me/avatar", protect, upload.single("avatar"), uploadAvatar);
router.get("/:id", optionalAuth, getUserProfile);
router.get("/:id/content", optionalAuth, getUserContent);

module.exports = router;
