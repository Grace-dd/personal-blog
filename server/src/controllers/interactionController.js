const mongoose = require("mongoose");
const Comment = require("../models/Comment");
const CommentLike = require("../models/CommentLike");
const Like = require("../models/Like");
const Notification = require("../models/Notification");
const Post = require("../models/Post");
const {
  buildCommentTree,
  getCommentInteractionSummary,
  getPostInteractionSummary
} = require("../utils/interactionHelpers");
const { createNotification } = require("../utils/notificationHelpers");
const { sendPostEvent, sendUserEvent } = require("../utils/realtime");

const assertPostExists = async (postId) => {
  if (!mongoose.Types.ObjectId.isValid(postId)) {
    const error = new Error("Invalid post id");
    error.statusCode = 400;
    throw error;
  }

  const post = await Post.findById(postId).select("_id author status");

  if (!post) {
    const error = new Error("Post not found");
    error.statusCode = 404;
    throw error;
  }

  return post;
};

const collectDescendantCommentIds = async (rootId) => {
  const pending = [String(rootId)];
  const collected = new Set();

  while (pending.length) {
    const currentId = pending.pop();
    if (collected.has(currentId)) {
      continue;
    }

    collected.add(currentId);
    const children = await Comment.find({ parentComment: currentId }).select("_id");
    children.forEach((child) => {
      pending.push(String(child._id));
    });
  }

  return [...collected];
};

const toggleLike = async (req, res, next) => {
  try {
    const post = await assertPostExists(req.params.id);
    const existingLike = await Like.findOne({
      user: req.user._id,
      post: post._id
    });

    let liked;

    if (existingLike) {
      await existingLike.deleteOne();
      liked = false;
    } else {
      await Like.create({
        user: req.user._id,
        post: post._id
      });
      liked = true;
      await createNotification({
        recipient: post.author,
        actor: req.user._id,
        type: "post_like",
        post: post._id,
        message: `${req.user.username} liked your post`
      });
    }

    const [likesCount, commentsCount] = await Promise.all([
      Like.countDocuments({ post: post._id }),
      Comment.countDocuments({ post: post._id })
    ]);

    res.json({
      success: true,
      message: liked ? "Post liked successfully" : "Like removed successfully",
      data: {
        postId: String(post._id),
        likedByCurrentUser: liked,
        likesCount,
        commentsCount
      }
    });

    sendPostEvent(String(post._id), "post:interaction", {
      postId: String(post._id),
      interactions: {
        likesCount,
        commentsCount
      }
    });
  } catch (error) {
    if (error.statusCode) {
      res.status(error.statusCode);
    }
    next(error);
  }
};

const createComment = async (req, res, next) => {
  try {
    const post = await assertPostExists(req.params.id);
    const { content, parentComment } = req.body;

    if (!content || !content.trim()) {
      res.status(400);
      throw new Error("Comment content is required");
    }

    let parent = null;

    if (parentComment) {
      parent = await Comment.findOne({
        _id: parentComment,
        post: post._id
      });

      if (!parent) {
        res.status(400);
        throw new Error("Parent comment not found in this post");
      }
    }

    const comment = await Comment.create({
      content: content.trim(),
      user: req.user._id,
      post: post._id,
      parentComment: parent?._id || null
    });

    const populatedComment = await Comment.findById(comment._id)
      .populate("user", "username email")
      .lean();
    const commentInteractions = await getCommentInteractionSummary(
      [populatedComment._id],
      req.user._id
    );

    const commentsCount = await Comment.countDocuments({ post: post._id });
    const enrichedComment = {
      ...populatedComment,
      replies: [],
      interactions: commentInteractions[String(populatedComment._id)] || {
        likesCount: 0,
        likedByCurrentUser: false
      }
    };

    await createNotification({
      recipient: parent ? parent.user : post.author,
      actor: req.user._id,
      type: parent ? "comment_reply" : "comment",
      post: post._id,
      comment: comment._id,
      message: parent
        ? `${req.user.username} replied to your comment`
        : `${req.user.username} commented on your post`
    });

    res.status(201).json({
      success: true,
      message: "Comment added successfully",
      data: {
        comment: enrichedComment,
        commentsCount
      }
    });

    sendPostEvent(String(post._id), "comment:created", {
      postId: String(post._id),
      comment: enrichedComment,
      commentsCount
    });
  } catch (error) {
    if (error.statusCode) {
      res.status(error.statusCode);
    }
    next(error);
  }
};

const getCommentsByPost = async (req, res, next) => {
  try {
    const post = await assertPostExists(req.params.id);
    const comments = await Comment.find({ post: post._id })
      .populate("user", "username email")
      .sort({ createdAt: 1 })
      .lean();
    const commentSummary = await getCommentInteractionSummary(
      comments.map((comment) => comment._id),
      req.user?._id
    );
    const enrichedComments = comments.map((comment) => ({
      ...comment,
      interactions: commentSummary[String(comment._id)] || {
        likesCount: 0,
        likedByCurrentUser: false
      }
    }));

    res.json({
      success: true,
      message: "Comments fetched successfully",
      data: {
        items: buildCommentTree(enrichedComments),
        total: comments.length
      }
    });
  } catch (error) {
    if (error.statusCode) {
      res.status(error.statusCode);
    }
    next(error);
  }
};

const updateComment = async (req, res, next) => {
  try {
    const { content } = req.body;
    const comment = await Comment.findById(req.params.commentId)
      .populate("user", "username email");

    if (!comment) {
      res.status(404);
      throw new Error("Comment not found");
    }

    if (String(comment.user._id) !== String(req.user._id)) {
      res.status(403);
      throw new Error("You can only edit your own comments");
    }

    comment.content = String(content || "").trim();
    comment.isEdited = true;
    comment.editedAt = new Date();
    await comment.save();

    const commentSummary = await getCommentInteractionSummary(
      [comment._id],
      req.user._id
    );

    const responseComment = {
      ...(comment.toObject ? comment.toObject() : comment),
      interactions: commentSummary[String(comment._id)] || {
        likesCount: 0,
        likedByCurrentUser: false
      }
    };

    res.json({
      success: true,
      message: "Comment updated successfully",
      data: {
        comment: responseComment
      }
    });

    sendPostEvent(String(comment.post), "comment:updated", {
      postId: String(comment.post),
      comment: responseComment
    });
  } catch (error) {
    next(error);
  }
};

const deleteComment = async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.commentId);

    if (!comment) {
      res.status(404);
      throw new Error("Comment not found");
    }

    if (String(comment.user) !== String(req.user._id)) {
      res.status(403);
      throw new Error("You can only delete your own comments");
    }

    const relatedIds = await collectDescendantCommentIds(comment._id);

    await CommentLike.deleteMany({ comment: { $in: relatedIds } });
    await Notification.deleteMany({ comment: { $in: relatedIds } });
    await Comment.deleteMany({ _id: { $in: relatedIds } });

    const commentsCount = await Comment.countDocuments({ post: comment.post });

    res.json({
      success: true,
      message: "Comment deleted successfully",
      data: {
        commentId: String(comment._id),
        commentsCount
      }
    });

    sendPostEvent(String(comment.post), "comment:deleted", {
      postId: String(comment.post),
      commentId: String(comment._id),
      commentsCount
    });
  } catch (error) {
    next(error);
  }
};

const toggleCommentLike = async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.commentId);

    if (!comment) {
      res.status(404);
      throw new Error("Comment not found");
    }

    const existingLike = await CommentLike.findOne({
      comment: comment._id,
      user: req.user._id
    });

    let likedByCurrentUser;

    if (existingLike) {
      await existingLike.deleteOne();
      likedByCurrentUser = false;
    } else {
      await CommentLike.create({
        comment: comment._id,
        user: req.user._id
      });
      likedByCurrentUser = true;
      await createNotification({
        recipient: comment.user,
        actor: req.user._id,
        type: "comment_like",
        post: comment.post,
        comment: comment._id,
        message: `${req.user.username} liked your comment`
      });
    }

    const likesCount = await CommentLike.countDocuments({ comment: comment._id });

    res.json({
      success: true,
      message: likedByCurrentUser
        ? "Comment liked successfully"
        : "Comment like removed successfully",
      data: {
        commentId: String(comment._id),
        likesCount,
        likedByCurrentUser
      }
    });

    sendPostEvent(String(comment.post), "comment:liked", {
      postId: String(comment.post),
      commentId: String(comment._id),
      interactions: {
        likesCount
      }
    });
  } catch (error) {
    next(error);
  }
};

const getPostInteractions = async (postId, currentUserId) => {
  const summary = await getPostInteractionSummary([postId], currentUserId);
  return (
    summary[String(postId)] || {
      likesCount: 0,
      commentsCount: 0,
      likedByCurrentUser: false
    }
  );
};

module.exports = {
  toggleLike,
  createComment,
  getCommentsByPost,
  updateComment,
  deleteComment,
  toggleCommentLike,
  getPostInteractions
};
