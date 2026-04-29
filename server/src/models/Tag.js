const mongoose = require("mongoose");

const tagSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    postsCount: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

tagSchema.index({ postsCount: -1, name: 1 });

module.exports = mongoose.model("Tag", tagSchema);
