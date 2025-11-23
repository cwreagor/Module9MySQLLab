const pool = require("../config/db");

exports.createComment = async (user_id, post_id, content) => {
  const [result] = await pool.query(
    "INSERT INTO comments (user_id, post_id, content) VALUES (?, ?, ?)",
    [user_id, post_id, content]
  );
  return { comment_id: result.insertId, user_id, post_id, content };
};

exports.getCommentsForPost = async (post_id) => {
  const [rows] = await pool.query(
    `SELECT c.comment_id, c.content, c.created_at,
            u.user_id, u.username
     FROM comments c
     JOIN users u ON c.user_id = u.user_id
     WHERE c.post_id = ?
     ORDER BY c.created_at DESC`,
    [post_id]
  );
  return rows;
};