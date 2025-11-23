const Post = require("../models/postModel");

exports.createPost = async (req, res) => {
  try {
    const { user_id, title, description, image_url } = req.body;
    if (!user_id || !title) {
      return res.status(400).json({ message: "user_id and title are required" });
    }

    const post = await Post.createPost(user_id, title, description, image_url);
    res.status(201).json(post);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error creating post", error: err.message });
  }
};

exports.getAllPosts = async (req, res) => {
  try {
    const posts = await Post.getAllPosts();
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: "Error fetching posts" });
  }
};

exports.getPostById = async (req, res) => {
  try {
    const post = await Post.getPostById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });
    res.json(post);
  } catch (err) {
    res.status(500).json({ message: "Error fetching post" });
  }
};