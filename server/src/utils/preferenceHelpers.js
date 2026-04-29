const Like = require("../models/Like");
const PostPreference = require("../models/PostPreference");
const Post = require("../models/Post");

const uniqueStrings = (items = []) => [...new Set(items.filter(Boolean))];

const getPostPreferenceSummary = async (postIds, currentUserId) => {
  if (!postIds.length || !currentUserId) {
    return {};
  }

  const preferences = await PostPreference.find({
    user: currentUserId,
    post: { $in: postIds }
  }).lean();

  return preferences.reduce((summary, item) => {
    summary[String(item.post)] = {
      savedByCurrentUser: Boolean(item.saved),
      hiddenByCurrentUser: Boolean(item.hidden),
      preferenceScore: item.preferenceScore || 0,
      viewedAt: item.viewedAt || null
    };
    return summary;
  }, {});
};

const getUserFeedSignals = async (userId, limit = 40) => {
  if (!userId) {
    return {
      positiveTags: [],
      hiddenPostIds: [],
      savedPostIds: []
    };
  }

  const [preferences, likes] = await Promise.all([
    PostPreference.find({ user: userId })
      .sort({ lastInteractionAt: -1 })
      .limit(limit)
      .populate("post", "tags")
      .lean(),
    Like.find({ user: userId })
      .sort({ createdAt: -1 })
      .limit(limit)
      .populate("post", "tags")
      .lean()
  ]);

  const positiveTags = uniqueStrings([
    ...preferences
      .filter((item) => item.preferenceScore >= 0 || item.saved)
      .flatMap((item) => item.post?.tags || []),
    ...likes.flatMap((item) => item.post?.tags || [])
  ]);

  return {
    positiveTags,
    hiddenPostIds: preferences
      .filter((item) => item.hidden)
      .map((item) => item.post?._id || item.post)
      .filter(Boolean),
    savedPostIds: preferences
      .filter((item) => item.saved)
      .map((item) => item.post?._id || item.post)
      .filter(Boolean)
  };
};

const buildRecommendationScore = (post, positiveTags = []) => {
  const tags = post.tags || [];
  const matchingTags = tags.filter((tag) => positiveTags.includes(tag)).length;
  const createdAt = post.createdAt ? new Date(post.createdAt).getTime() : Date.now();
  const hoursSincePublish = Math.max((Date.now() - createdAt) / (1000 * 60 * 60), 1);
  const freshnessScore = Math.max(0, 36 - hoursSincePublish) / 6;

  return (
    (post.likesCount || 0) * 2.5 +
    (post.commentsCount || 0) * 3 +
    (post.viewsCount || 0) * 0.15 +
    (post.media?.length || 0) * 2 +
    matchingTags * 4 +
    freshnessScore
  );
};

const toggleSavedState = async (postId, userId) => {
  const post = await Post.findById(postId);

  if (!post) {
    const error = new Error("Post not found");
    error.statusCode = 404;
    throw error;
  }

  const preference =
    (await PostPreference.findOne({ user: userId, post: postId })) ||
    new PostPreference({ user: userId, post: postId });

  preference.saved = !preference.saved;
  preference.lastInteractionAt = new Date();
  await preference.save();

  post.savesCount = Math.max(
    0,
    post.savesCount + (preference.saved ? 1 : -1)
  );
  await post.save();

  return {
    saved: preference.saved,
    savesCount: post.savesCount
  };
};

module.exports = {
  getPostPreferenceSummary,
  getUserFeedSignals,
  buildRecommendationScore,
  toggleSavedState
};
