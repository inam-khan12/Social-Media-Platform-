import express from "express";
import { toggleLike } from "../controllers/like.controller.js";
import { protectRoute } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/:postId", protectRoute, toggleLike);

export default router;