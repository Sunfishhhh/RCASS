const Post = require("../models/post");
const Comment = require("../models/comment");

// CREATE POST
exports.createPost = async (req, res) => {
  try {
    const post = await Post.create({
      ...req.body,
      author: req.user.id,
    });
    res.status(201).json(post);
  } catch {
    res.status(500).json({ message: "Failed to create post" });
  }
};

// GET ALL POSTS
exports.getPosts = async (req, res) => {
  try {
    const posts = await Post.find()
      .populate("author", "username profilePicture")
      .sort({ createdAt: -1 });

    res.json(posts);
  } catch {
    res.status(500).json({ message: "Failed to fetch posts" });
  }
};

// FAVORITE POST
exports.favoritePost = async (req, res) => {
  await Post.findByIdAndUpdate(req.params.id, {
    $addToSet: { favorites: req.user.id },
  });
  res.json({ message: "Post favorited" });
};

// REPORT POST
exports.reportPost = async (req, res) => {
  await Post.findByIdAndUpdate(req.params.id, {
    $addToSet: { reports: req.user.id },
  });
  res.json({ message: "Post reported" });
};

// ADD COMMENT
exports.addComment = async (req, res) => {
  const comment = await Comment.create({
    post: req.params.id,
    author: req.user.id,
    text: req.body.text,
  });
  res.status(201).json(comment);
};

// GET COMMENTS
exports.getComments = async (req, res) => {
  const comments = await Comment.find({ post: req.params.id })
    .populate("author", "username");

  res.json(comments);
};
