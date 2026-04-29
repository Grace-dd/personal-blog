const mongoose = require("mongoose");

const adminLogSchema = new mongoose.Schema(
  {
    actor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    action: {
      type: String,
      required: true,
      trim: true
    },
    targetType: {
      type: String,
      enum: ["post", "user", "system"],
      required: true
    },
    targetId: {
      type: mongoose.Schema.Types.ObjectId,
      default: null
    },
    details: {
      type: mongoose.Schema.Types.Mixed,
      default: {}
    },
    ipAddress: {
      type: String,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

adminLogSchema.index({ createdAt: -1 });
adminLogSchema.index({ actor: 1, createdAt: -1 });
adminLogSchema.index({ targetType: 1, createdAt: -1 });

module.exports = mongoose.model("AdminLog", adminLogSchema);
