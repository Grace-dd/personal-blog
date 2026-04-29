const Comment = require("../models/Comment");
const CommentLike = require("../models/CommentLike");
const Like = require("../models/Like");

const buildCommentTree = (comments) => {
  const commentMap = new Map();

  comments.forEach((comment) => {
    commentMap.set(String(comment._id), {
      ...comment,
      replies: []
    });
  });

  const roots = [];

  comments.forEach((comment) => {
    const current = commentMap.get(String(comment._id));
    const parentId = comment.parentComment ? String(comment.parentComment) : null;

    if (parentId && commentMap.has(parentId)) {
      commentMap.get(parentId).replies.push(current);
      return;
    }

    roots.push(current);
  });

  return roots;
};

const getPostInteractionSummary = async (postIds, currentUserId) => {
  if (!postIds.length) {
    return {};
  }

  const normalizedIds = postIds.map((id) => String(id));

  const [likeCounts, commentCounts, currentUserLikes] = await Promise.all([
    Like.aggregate([
      { $match: { post: { $in: postIds } } },
      { $group: { _id: "$post", count: { $sum: 1 } } }
    ]),
    Comment.aggregate([
      { $match: { post: { $in: postIds } } },
      { $group: { _id: "$post", count: { $sum: 1 } } }
    ]),
    currentUserId
      ? Like.find({
          post: { $in: postIds },
          user: currentUserId
        }).select("post")
      : []
  ]);

  const likeCountMap = new Map(
    likeCounts.map((item) => [String(item._id), item.count])
  );
  const commentCountMap = new Map(
    commentCounts.map((item) => [String(item._id), item.count])
  );
  const likedPostIds = new Set(
    currentUserLikes.map((item) => String(item.post))
  );

  return normalizedIds.reduce((summary, id) => {
    summary[id] = {
      likesCount: likeCountMap.get(id) || 0,
      commentsCount: commentCountMap.get(id) || 0,
      likedByCurrentUser: likedPostIds.has(id)
    };
    return summary;
  }, {});
};

const getCommentInteractionSummary = async (commentIds, currentUserId) => {
  if (!commentIds.length) {
    return {};
  }

  const normalizedIds = commentIds.map((id) => String(id));
  const [likeCounts, currentUserLikes] = await Promise.all([
    CommentLike.aggregate([
      { $match: { comment: { $in: commentIds } } },
      { $group: { _id: "$comment", count: { $sum: 1 } } }
    ]),
    currentUserId
      ? CommentLike.find({
          comment: { $in: commentIds },
          user: currentUserId
        }).select("comment")
      : []
  ]);

  const likeCountMap = new Map(
    likeCounts.map((item) => [String(item._id), item.count])
  );
  const likedCommentIds = new Set(
    currentUserLikes.map((item) => String(item.comment))
  );

  return normalizedIds.reduce((summary, id) => {
    summary[id] = {
      likesCount: likeCountMap.get(id) || 0,
      likedByCurrentUser: likedCommentIds.has(id)
    };
    return summary;
  }, {});
};

module.exports = {
  buildCommentTree,
  getPostInteractionSummary,
  getCommentInteractionSummary
};
