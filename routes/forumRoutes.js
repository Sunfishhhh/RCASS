const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const {
  createPost,
  getPosts,
  replyToPost,
  getReplies,
} = require("../controllers/forumController");

router.post("/", auth, createPost);
router.get("/", getPosts);
router.post("/:postId/reply", auth, replyToPost);
router.get("/:postId/replies", getReplies);

module.exports = router;
