import express from "express";
import { toggleFollow } from "../controllers/follow.controller.js";
import { protectRoute } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/:userId", protectRoute, toggleFollow);

export default router;