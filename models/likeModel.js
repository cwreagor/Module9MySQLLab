const pool = require("../config/db");

exports.likePost = async (user_id, post_id) => {
  const [result] = await pool.query(
    "INSERT INTO likes (user_id, post_id) VALUES (?, ?)",
    [user_id, post_id]
  );
  return { like_id: result.insertId, user_id, post_id };
};

exports.countLikesForPost = async (post_id) => {
  const [rows] = await pool.query(
    "SELECT COUNT(*) AS likes FROM likes WHERE post_id = ?",
    [post_id]
  );
  return rows[0].likes;
};