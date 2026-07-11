import db from "../config/db.js";

export const createComment = async (userId, postId, comment) => {
  const [result] = await db.execute(
    "INSERT INTO comments(user_id, post_id, comment) VALUES(?,?,?)",
    [userId, postId, comment]
  );

  return result;
};

export const getCommentsByPost = async (postId) => {
  const [rows] = await db.execute(
    `SELECT
        comments.id,
        comments.comment,
        comments.created_at,
        users.id AS userId,
        users.username,
        users.profile_pic
     FROM comments
     JOIN users ON comments.user_id = users.id
     WHERE comments.post_id = ?
     ORDER BY comments.created_at ASC`,
    [postId]
  );

  return rows;
};