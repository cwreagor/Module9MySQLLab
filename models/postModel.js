const pool = require("../config/db");

exports.createPost = async (user_id, title, description, image_url) => {
  const [result] = await pool.query(
    "INSERT INTO posts (user_id, title, description, image_url) VALUES (?, ?, ?, ?)",
    [user_id, title, description, image_url]
  );
  return { post_id: result.insertId, user_id, title, description, image_url };
};

exports.getAllPosts = async () => {
  const [rows] = await pool.query(
    `SELECT p.post_id, p.title, p.description, p.image_url, p.created_at,
            u.user_id, u.username, u.email
     FROM posts p
     JOIN users u ON p.user_id = u.user_id
     ORDER BY p.created_at DESC`
  );
  return rows;
};

exports.getPostById = async (post_id) => {
  const [rows] = await pool.query(
    `SELECT p.post_id, p.title, p.description, p.image_url, p.created_at,
            u.user_id, u.username, u.email
     FROM posts p
     JOIN users u ON p.user_id = u.user_id
     WHERE p.post_id = ?`,
    [post_id]
  );
  return rows[0];
};