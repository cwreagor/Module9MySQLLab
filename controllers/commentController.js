const Comment = require("../models/commentModel");

exports.createComment = async (req, res) => {
  try {
    const { user_id, post_id, content } = req.body;
    if (!user_id || !post_id || !content) {
      return res.status(400).json({ message: "user_id, post_id and content are required" });
    }

    const comment = await Comment.createComment(user_id, post_id, content);
    res.status(201).json(comment);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error creating comment", error: err.message });
  }
};

exports.getCommentsForPost = async (req, res) => {
  try {
    const comments = await Comment.getCommentsForPost(req.params.postId);
    res.json(comments);
  } catch (err) {
    res.status(500).json({ message: "Error fetching comments" });
  }
};