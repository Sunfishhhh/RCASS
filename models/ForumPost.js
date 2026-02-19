const mongoose = require("mongoose");

const forumPostSchema = new mongoose.Schema(
  {
    title: String,
    content: String,
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    isFlagged: {
  type: Boolean,
  default: false,
}

  },
  { timestamps: true }
);

module.exports = mongoose.model("ForumPost", forumPostSchema);
