import db from "../config/db.js";

export const checkFollow = async (followerId, followingId) => {
  const [rows] = await db.execute(
    "SELECT * FROM followers WHERE follower_id = ? AND following_id = ?",
    [followerId, followingId]
  );

  return rows[0];
};

export const followUser = async (followerId, followingId) => {
  await db.execute(
    "INSERT INTO followers(follower_id, following_id) VALUES(?, ?)",
    [followerId, followingId]
  );
};

export const unfollowUser = async (followerId, followingId) => {
  await db.execute(
    "DELETE FROM followers WHERE follower_id = ? AND following_id = ?",
    [followerId, followingId]
  );
};