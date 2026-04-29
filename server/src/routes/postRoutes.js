const express = require("express");
const {
  uploadMedia,
  createPost,
  getPosts,
  getRecommendedPosts,
  getPostById,
  trackPostView,
  toggleSavePost,
  updatePostPreference,
  updatePost,
  deletePost
} = require("../controllers/postController");
const {
  toggleLike,
  createComment,
  getCommentsByPost,
  updateComment,
  deleteComment,
  toggleCommentLike
} = require("../controllers/interactionController");
const { protect, optionalAuth } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const router = express.Router();

router.post("/upload", protect, upload.array("files", 10), uploadMedia);
router.get("/", optionalAuth, getPosts);
router.get("/search", optionalAuth, getPosts);
router.get("/recommended", optionalAuth, getRecommendedPosts);
router.post("/:id/view", optionalAuth, trackPostView);
router.post("/:id/save", protect, toggleSavePost);
router.post("/:id/preference", protect, updatePostPreference);
router.post("/:id/like", protect, toggleLike);
router.get("/:id/comments", optionalAuth, getCommentsByPost);
router.post("/:id/comments", protect, createComment);
router.put("/:id/comments/:commentId", protect, updateComment);
router.delete("/:id/comments/:commentId", protect, deleteComment);
router.post("/:id/comments/:commentId/like", protect, toggleCommentLike);
router.get("/:id", optionalAuth, getPostById);
router.post("/", protect, createPost);
router.put("/:id", protect, updatePost);
router.delete("/:id", protect, deletePost);

module.exports = router;
