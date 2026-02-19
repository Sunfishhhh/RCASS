
const ForumReply = require("../models/ForumReply");
const ForumPost = require("../models/ForumPost");
// create post
export async function createPost(req, res) {
  try {
    const { title, content } = req.body;

    const post = new ForumPost({
      title,
      content,
      author: req.user.id,
    });

    await post.save();
    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ message: "Post creation failed" });
  }
}

// get all posts
export async function getPosts(req, res) {
  const posts = await find().populate("author", "username");
  res.json(posts);
}

// reply to post
export async function replyToPost(req, res) {
  const { content } = req.body;

  const reply = new ForumReply({
    content,
    postId: req.params.postId,
    author: req.user.id,
  });

  await reply.save();
  res.status(201).json(reply);
}

// get replies
export async function getReplies(req, res) {
  const replies = await _find({ postId: req.params.postId })
    .populate("author", "username");

  res.json(replies);
}
