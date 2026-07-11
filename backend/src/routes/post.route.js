import express from "express";
import { addPost, getPosts } from "../controllers/post.controller.js";
import { protectRoute } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/", protectRoute, addPost);
router.get("/", protectRoute, getPosts);

export default router;