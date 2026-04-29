const mongoose = require("mongoose");

const postPreferenceSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    post: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Post",
      required: true
    },
    viewedAt: {
      type: Date,
      default: null
    },
    viewCount: {
      type: Number,
      default: 0
    },
    saved: {
      type: Boolean,
      default: false
    },
    hidden: {
      type: Boolean,
      default: false
    },
    preferenceScore: {
      type: Number,
      enum: [-1, 0, 1],
      default: 0
    },
    lastInteractionAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

postPreferenceSchema.index({ user: 1, post: 1 }, { unique: true });
postPreferenceSchema.index({ user: 1, hidden: 1, saved: 1, lastInteractionAt: -1 });

module.exports = mongoose.model("PostPreference", postPreferenceSchema);
