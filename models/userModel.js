const pool = require("../config/db");

exports.createUser = async (username, email, password) => {
  const [result] = await pool.query(
    "INSERT INTO users (username, email, password) VALUES (?, ?, ?)",
    [username, email, password]
  );
  return { user_id: result.insertId, username, email };
};

exports.getUsers = async () => {
  const [rows] = await pool.query(
    "SELECT user_id, username, email, created_at FROM users"
  );
  return rows;
};