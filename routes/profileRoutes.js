// splitt







const express = require("express");
const router = express.Router();
const { getProfile, updateProfile } = require("../controllers/profileController");
const authMiddleware = require("../middleware/authMiddleware");

router.get("/", authMiddleware, getProfile);
router.put("/", authMiddleware, updateProfile);

module.exports = router;






const auth = require("../middleware/authMiddleware");
const forum = require("../controllers/forumController");

router.post("/", auth, forum.createPost);
router.get("/", forum.getPosts);

router.post("/:id/favorite", auth, forum.favoritePost);
router.post("/:id/report", auth, forum.reportPost);

router.post("/:id/comment", auth, forum.addComment);
router.get("/:id/comments", forum.getComments);

module.exports = router;








router.get("/", auth, profile.getProfile);
router.put("/", auth, profile.updateProfile);

router.post("/favorites/:id", auth, profile.addFavorite);
router.delete("/favorites/:id", auth, profile.removeFavorite);

module.exports = router;
