import db from "../config/db.js";

export const createPost = async (userId, content, image) => {
  const [result] = await db.execute(
    "INSERT INTO posts(user_id, content, image) VALUES(?,?,?)",
    [userId, content, image]
  );

  return result;
};

export const getAllPosts = async () => {
  const [rows] = await db.execute(`
    SELECT
      posts.id,
      posts.content,
      posts.image,
      posts.created_at,
      users.id AS userId,
      users.username,
      users.profile_pic
    FROM posts
    JOIN users ON posts.user_id = users.id
    ORDER BY posts.created_at DESC
  `);

  return rows;
};