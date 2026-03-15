import { Router } from "express";
import { createComment } from "../controllers/comment.controller.js";
import { authenticate } from "../middleware/auth.middleware.js";

export const commentRouter = Router();

commentRouter.post("/", authenticate, createComment);
