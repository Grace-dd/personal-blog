const Tag = require("../models/Tag");

const normalizeTagList = (tags = []) =>
  tags
    .map((tag) => String(tag).trim())
    .filter(Boolean)
    .map((tag) => tag.toLowerCase());

const toTagDocs = (tags = []) =>
  normalizeTagList(tags).map((tag) => ({
    name: tag,
    slug: tag
  }));

const syncTagsForPostChange = async (previousTags = [], nextTags = []) => {
  const prevSet = new Set(normalizeTagList(previousTags));
  const nextSet = new Set(normalizeTagList(nextTags));

  const removed = [...prevSet].filter((tag) => !nextSet.has(tag));
  const added = [...nextSet].filter((tag) => !prevSet.has(tag));

  if (removed.length) {
    await Tag.updateMany(
      { slug: { $in: removed } },
      { $inc: { postsCount: -1 } }
    );
    await Tag.deleteMany({ slug: { $in: removed }, postsCount: { $lte: 0 } });
  }

  if (added.length) {
    const docs = toTagDocs(added);

    for (const doc of docs) {
      await Tag.findOneAndUpdate(
        { slug: doc.slug },
        {
          $setOnInsert: { name: doc.name, slug: doc.slug },
          $inc: { postsCount: 1 }
        },
        { upsert: true, new: true }
      );
    }
  }
};

module.exports = {
  normalizeTagList,
  syncTagsForPostChange
};
