const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, "Username is required"],
      trim: true,
      minlength: [3, "Username must be at least 3 characters"],
      maxlength: [30, "Username cannot exceed 30 characters"]
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Please provide a valid email address"]
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters"]
    },
    displayName: {
      type: String,
      trim: true,
      maxlength: [40, "Display name cannot exceed 40 characters"],
      default: ""
    },
    bio: {
      type: String,
      trim: true,
      maxlength: [240, "Bio cannot exceed 240 characters"],
      default: ""
    },
    avatarUrl: {
      type: String,
      default: ""
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user"
    },
    settings: {
      profileVisibility: {
        type: String,
        enum: ["public", "private"],
        default: "public"
      },
      showEmail: {
        type: Boolean,
        default: false
      },
      allowNotifications: {
        type: Boolean,
        default: true
      },
      searchableProfile: {
        type: Boolean,
        default: true
      },
      appearance: {
        theme: {
          type: String,
          enum: ["light", "sun", "violet", "meadow", "prism", "blue", "pink"],
          default: "light"
        },
        language: {
          type: String,
          enum: ["zh", "en", "ko"],
          default: "zh"
        }
      },
      feedPreferences: {
        interests: {
          type: [String],
          default: []
        },
        compactMode: {
          type: Boolean,
          default: false
        },
        showRecommendations: {
          type: Boolean,
          default: true
        }
      }
    }
  },
  {
    timestamps: true
  }
);

userSchema.index({ role: 1, createdAt: -1 });

userSchema.pre("save", async function hashPassword(next) {
  if (!this.isModified("password")) {
    return next();
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

userSchema.methods.comparePassword = function comparePassword(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model("User", userSchema);
