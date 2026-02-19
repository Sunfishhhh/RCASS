const mongoose = require("mongoose");

const forumReplySchema = new mongoose.Schema(
  {
    content: String,
    postId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ForumPost",
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("ForumReply", forumReplySchema);
