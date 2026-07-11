import {
  checkFollow,
  followUser,
  unfollowUser,
} from "../models/follow.model.js";

export const toggleFollow = async (req, res) => {
  try {
    const followerId = req.user.id;
    const { userId } = req.params;

    // User khud ko follow nahi kar sakta
    if (Number(followerId) === Number(userId)) {
      return res.status(400).json({
        success: false,
        message: "You cannot follow yourself",
      });
    }

    const existingFollow = await checkFollow(followerId, userId);

    if (existingFollow) {
      await unfollowUser(followerId, userId);

      return res.status(200).json({
        success: true,
        message: "User unfollowed successfully",
      });
    }

    await followUser(followerId, userId);

    return res.status(200).json({
      success: true,
      message: "User followed successfully",
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};