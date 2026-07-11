import {
  checkLike,
  addLike,
  removeLike,
} from "../models/like.model.js";

export const toggleLike = async (req, res) => {
  try {
    const userId = req.user.id;
    const { postId } = req.params;

    const liked = await checkLike(userId, postId);

    if (liked) {
      await removeLike(userId, postId);

      return res.status(200).json({
        success: true,
        message: "Post unliked",
      });
    }

    await addLike(userId, postId);

    return res.status(200).json({
      success: true,
      message: "Post liked",
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};