import express from "express";
import {
  addComment,
  getComments,
} from "../controllers/comment.controller.js";
import { protectRoute } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/:postId", protectRoute, addComment);
router.get("/:postId", protectRoute, getComments);

export default router;