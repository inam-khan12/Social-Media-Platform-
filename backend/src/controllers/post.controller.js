import { createPost, getAllPosts } from "../models/post.model.js";

export const addPost = async (req, res) => {
  try {
    const { content, image } = req.body;

    // Validation
    if (!content) {
      return res.status(400).json({
        success: false,
        message: "Post content is required",
      });
    }

    // Logged-in User ID
    const userId = req.user.id;

    // Save Post
    await createPost(userId, content, image || null);

    return res.status(201).json({
      success: true,
      message: "Post created successfully",
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export const getPosts = async (req, res) => {
  try {
    const posts = await getAllPosts();

    return res.status(200).json({
      success: true,
      posts,
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};