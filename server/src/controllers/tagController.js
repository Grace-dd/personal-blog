const Tag = require("../models/Tag");

const getTags = async (req, res, next) => {
  try {
    const limit = Math.min(
      Math.max(Number.parseInt(req.query.limit || "12", 10), 1),
      50
    );

    const tags = await Tag.find({ postsCount: { $gt: 0 } })
      .sort({ postsCount: -1, name: 1 })
      .limit(limit)
      .lean();

    res.json({
      success: true,
      message: "Tags fetched successfully",
      data: {
        items: tags
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTags
};
