import db from "../config/db.js";

export const checkLike = async (userId, postId) => {
  const [rows] = await db.execute(
    "SELECT * FROM likes WHERE user_id = ? AND post_id = ?",
    [userId, postId]
  );

  return rows[0];
};

export const addLike = async (userId, postId) => {
  await db.execute(
    "INSERT INTO likes(user_id, post_id) VALUES(?, ?)",
    [userId, postId]
  );
};

export const removeLike = async (userId, postId) => {
  await db.execute(
    "DELETE FROM likes WHERE user_id = ? AND post_id = ?",
    [userId, postId]
  );
};