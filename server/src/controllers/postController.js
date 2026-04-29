const path = require("path");
const Post = require("../models/Post");
const Like = require("../models/Like");
const PostPreference = require("../models/PostPreference");
const User = require("../models/User");
const { getPostInteractionSummary } = require("../utils/interactionHelpers");
const {
  buildRecommendationScore,
  getPostPreferenceSummary,
  getUserFeedSignals,
  toggleSavedState
} = require("../utils/preferenceHelpers");
const { syncTagsForPostChange } = require("../utils/tagHelpers");
const {
  deleteFileIfExists,
  getMediaType
} = require("../utils/fileHelpers");

const buildFileUrl = (req, file) => {
  const mediaFolder =
    getMediaType(file.mimetype) === "image"
      ? "images"
      : getMediaType(file.mimetype) === "video"
        ? "videos"
        : "audios";

  return `${req.protocol}://${req.get("host")}/uploads/${mediaFolder}/${file.filename}`;
};

const mapFileToMedia = (req, file) => ({
  type: getMediaType(file.mimetype),
  originalName: file.originalname,
  filename: file.filename,
  mimeType: file.mimetype,
  size: file.size,
  url: buildFileUrl(req, file)
});

const escapeRegex = (value = "") =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const normalizeTags = (tags) => {
  if (!tags) {
    return [];
  }

  if (Array.isArray(tags)) {
    return tags
      .map((tag) => String(tag).trim())
      .filter(Boolean);
  }

  return String(tags)
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);
};

const buildFeedQuery = ({ status, author, tag, q, authorQuery, authorIds }) => {
  const query = {};

  if (status) {
    query.status = status;
  }

  if (author) {
    query.author = author;
  }

  if (tag) {
    query.tags = String(tag).toLowerCase();
  }

  if (authorQuery && authorIds.length) {
    query.author = { $in: authorIds };
  } else if (authorQuery) {
    query.author = { $in: [] };
  }

  if (q) {
    query.$or = [
      { title: { $regex: escapeRegex(q), $options: "i" } },
      { summary: { $regex: escapeRegex(q), $options: "i" } },
      { content: { $regex: escapeRegex(q), $options: "i" } }
    ];
  }

  return query;
};

const enrichPostsForViewer = async (posts, currentUserId) => {
  const interactionSummary = await getPostInteractionSummary(
    posts.map((post) => post._id),
    currentUserId
  );
  const preferenceSummary = await getPostPreferenceSummary(
    posts.map((post) => post._id),
    currentUserId
  );

  return posts.map((post) => ({
    ...post,
    interactions: interactionSummary[String(post._id)] || {
      likesCount: 0,
      commentsCount: 0,
      likedByCurrentUser: false
    },
    experience: preferenceSummary[String(post._id)] || {
      savedByCurrentUser: false,
      hiddenByCurrentUser: false,
      preferenceScore: 0,
      viewedAt: null
    }
  }));
};

const resolveSort = (sortBy) => {
  switch (sortBy) {
    case "oldest":
      return { createdAt: 1 };
    case "author":
      return { author: 1, createdAt: -1 };
    case "updated":
      return { updatedAt: -1 };
    case "latest":
    default:
      return { createdAt: -1 };
  }
};

const uploadMedia = async (req, res, next) => {
  try {
    const files = req.files || [];

    if (!files.length) {
      res.status(400);
      throw new Error("Please upload at least one file");
    }

    res.status(201).json({
      success: true,
      message: "Files uploaded successfully",
      data: files.map((file) => mapFileToMedia(req, file))
    });
  } catch (error) {
    next(error);
  }
};

const createPost = async (req, res, next) => {
  try {
    const { title, summary, content, status, tags, media, coverImage } = req.body;

    if (!title || !content) {
      res.status(400);
      throw new Error("Title and content are required");
    }

    const parsedMedia = media ? JSON.parse(media) : [];

    const nextTags = normalizeTags(tags);
    const post = await Post.create({
      title,
      summary,
      content,
      status: status || "published",
      tags: nextTags,
      media: Array.isArray(parsedMedia) ? parsedMedia : [],
      coverImage: coverImage || "",
      author: req.user._id
    });
    await syncTagsForPostChange([], nextTags);

    const populatedPost = await post.populate("author", "username email");

    res.status(201).json({
      success: true,
      message: "Post created successfully",
      data: populatedPost
    });
  } catch (error) {
    next(error);
  }
};

const getPosts = async (req, res, next) => {
  try {
    const page = Math.max(Number.parseInt(req.query.page || "1", 10), 1);
    const limit = Math.min(
      Math.max(Number.parseInt(req.query.limit || "6", 10), 1),
      20
    );
    const sortBy = req.query.sortBy || "latest";
    const author = req.query.author || "";
    const authorQuery = req.query.authorQuery || "";
    const tag = req.query.tag || "";
    const q = req.query.q || "";
    const requestedStatus = req.query.status || "published";
    const status =
      requestedStatus === "all" && req.user ? undefined : requestedStatus;
    const authorUsers = authorQuery
      ? await User.find({
          "settings.searchableProfile": true,
          $or: [
            { username: { $regex: escapeRegex(authorQuery), $options: "i" } },
            { email: { $regex: escapeRegex(authorQuery), $options: "i" } }
          ]
        }).select("_id")
      : [];
    const authorIds = authorUsers.map((user) => user._id);

    const userSignals = req.user
      ? await getUserFeedSignals(req.user._id)
      : { hiddenPostIds: [] };
    const query = buildFeedQuery({
      status,
      author,
      tag,
      q,
      authorQuery,
      authorIds
    });
    if (userSignals.hiddenPostIds.length) {
      query._id = { $nin: userSignals.hiddenPostIds };
    }
    const total = await Post.countDocuments(query);
    const posts = await Post.find(query)
      .populate("author", "username email")
      .sort(resolveSort(sortBy))
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();
    const enrichedPosts = await enrichPostsForViewer(posts, req.user?._id);

    res.json({
      success: true,
      message: "Posts fetched successfully",
      data: {
        items: enrichedPosts,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit) || 1,
          hasNextPage: page * limit < total,
          hasPreviousPage: page > 1
        },
        filters: {
          sortBy,
          author,
          authorQuery,
          tag,
          q,
          status: status || "all"
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

const getPostById = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate("author", "username email")
      .lean();

    if (!post) {
      res.status(404);
      throw new Error("Post not found");
    }

    const [interactionSummary, preferenceSummary] = await Promise.all([
      getPostInteractionSummary([post._id], req.user?._id),
      getPostPreferenceSummary([post._id], req.user?._id)
    ]);

    res.json({
      success: true,
      message: "Post fetched successfully",
      data: {
        ...post,
        interactions: interactionSummary[String(post._id)] || {
          likesCount: 0,
          commentsCount: 0,
          likedByCurrentUser: false
        },
        experience: preferenceSummary[String(post._id)] || {
          savedByCurrentUser: false,
          hiddenByCurrentUser: false,
          preferenceScore: 0,
          viewedAt: null
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

const getRecommendedPosts = async (req, res, next) => {
  try {
    const limit = Math.min(
      Math.max(Number.parseInt(req.query.limit || "8", 10), 1),
      12
    );
    const userSignals = req.user
      ? await getUserFeedSignals(req.user._id, 60)
      : { positiveTags: [], hiddenPostIds: [], savedPostIds: [] };
    const baseQuery = {
      status: "published"
    };

    if (req.user) {
      baseQuery.author = { $ne: req.user._id };
    }

    if (userSignals.hiddenPostIds.length) {
      baseQuery._id = { $nin: userSignals.hiddenPostIds };
    }

    const posts = await Post.find(baseQuery)
      .populate("author", "username email")
      .sort({ createdAt: -1 })
      .limit(36)
      .lean();
    const interactionSummary = await getPostInteractionSummary(
      posts.map((post) => post._id),
      req.user?._id
    );

    const rankedPosts = posts
      .map((post) => {
        const interactions = interactionSummary[String(post._id)] || {
          likesCount: 0,
          commentsCount: 0,
          likedByCurrentUser: false
        };
        return {
          ...post,
          interactions,
          recommendationScore: buildRecommendationScore(
            {
              ...post,
              likesCount: interactions.likesCount,
              commentsCount: interactions.commentsCount
            },
            userSignals.positiveTags || []
          )
        };
      })
      .sort((left, right) => right.recommendationScore - left.recommendationScore)
      .slice(0, limit);
    const enriched = await enrichPostsForViewer(rankedPosts, req.user?._id);

    res.json({
      success: true,
      message: "Recommended posts fetched successfully",
      data: {
        items: enriched,
        source: {
          preferredTags: userSignals.positiveTags || [],
          savedPostIds: (userSignals.savedPostIds || []).map((id) => String(id))
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

const trackPostView = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      res.status(404);
      throw new Error("Post not found");
    }

    post.viewsCount += 1;
    await post.save();

    if (req.user) {
      const preference =
        (await PostPreference.findOne({ user: req.user._id, post: post._id })) ||
        new PostPreference({ user: req.user._id, post: post._id });
      preference.viewCount += 1;
      preference.viewedAt = new Date();
      preference.lastInteractionAt = new Date();
      await preference.save();
    }

    res.json({
      success: true,
      message: "View tracked successfully",
      data: {
        viewsCount: post.viewsCount
      }
    });
  } catch (error) {
    next(error);
  }
};

const toggleSavePost = async (req, res, next) => {
  try {
    const data = await toggleSavedState(req.params.id, req.user._id);

    res.json({
      success: true,
      message: data.saved ? "Post saved successfully" : "Post removed from saved",
      data
    });
  } catch (error) {
    if (error.statusCode) {
      res.status(error.statusCode);
    }
    next(error);
  }
};

const updatePostPreference = async (req, res, next) => {
  try {
    const { action } = req.body;
    const post = await Post.findById(req.params.id);

    if (!post) {
      res.status(404);
      throw new Error("Post not found");
    }

    const preference =
      (await PostPreference.findOne({ user: req.user._id, post: post._id })) ||
      new PostPreference({ user: req.user._id, post: post._id });

    switch (action) {
      case "more":
        preference.preferenceScore = 1;
        preference.hidden = false;
        break;
      case "less":
        preference.preferenceScore = -1;
        break;
      case "hide":
        preference.hidden = true;
        preference.preferenceScore = -1;
        break;
      case "unhide":
        preference.hidden = false;
        preference.preferenceScore = 0;
        break;
      case "clear":
        preference.hidden = false;
        preference.preferenceScore = 0;
        break;
      default:
        res.status(400);
        throw new Error("Invalid preference action");
    }

    preference.lastInteractionAt = new Date();
    await preference.save();

    res.json({
      success: true,
      message: "Preference updated successfully",
      data: {
        hidden: preference.hidden,
        preferenceScore: preference.preferenceScore
      }
    });
  } catch (error) {
    next(error);
  }
};

const updatePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      res.status(404);
      throw new Error("Post not found");
    }

    if (post.author.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error("You can only edit your own posts");
    }

    const nextMedia = req.body.media ? JSON.parse(req.body.media) : post.media;
    const previousTags = [...post.tags];
    const nextTags = req.body.tags ? normalizeTags(req.body.tags) : post.tags;

    post.title = req.body.title ?? post.title;
    post.summary = req.body.summary ?? post.summary;
    post.content = req.body.content ?? post.content;
    post.status = req.body.status ?? post.status;
    post.tags = nextTags;
    post.coverImage = req.body.coverImage ?? post.coverImage;
    post.media = Array.isArray(nextMedia) ? nextMedia : post.media;

    await post.save();
    await syncTagsForPostChange(previousTags, nextTags);
    await post.populate("author", "username email");

    res.json({
      success: true,
      message: "Post updated successfully",
      data: post
    });
  } catch (error) {
    next(error);
  }
};

const deletePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      res.status(404);
      throw new Error("Post not found");
    }

    if (post.author.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error("You can only delete your own posts");
    }

    await syncTagsForPostChange(post.tags, []);
    post.media.forEach((item) => {
      if (item.url) {
        const relativePath = item.url.split("/uploads/")[1];
        if (relativePath) {
          deleteFileIfExists(path.join(__dirname, "..", "uploads", relativePath));
        }
      }
    });

    await post.deleteOne();

    res.json({
      success: true,
      message: "Post deleted successfully"
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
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
};
