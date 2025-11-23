const Like = require("../models/likeModel");

exports.likePost = async (req, res) => {
  try {
    const { user_id, post_id } = req.body;
    if (!user_id || !post_id) {
      return res.status(400).json({ message: "user_id and post_id are required" });
    }

    const like = await Like.likePost(user_id, post_id);
    res.status(201).json(like);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error liking post", error: err.message });
  }
};

exports.getLikesForPost = async (req, res) => {
  try {
    const likes = await Like.countLikesForPost(req.params.postId);
    res.json({ post_id: req.params.postId, likes });
  } catch (err) {
    res.status(500).json({ message: "Error fetching likes" });
  }
};