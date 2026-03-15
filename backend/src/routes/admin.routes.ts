import { Router } from "express";
import { analytics, createMovie, deleteMovie, moderateReview, updateMovie } from "../controllers/admin.controller.js";
import { authenticate, requireAdmin } from "../middleware/auth.middleware.js";

export const adminRouter = Router();

adminRouter.use(authenticate, requireAdmin);
adminRouter.get("/analytics", analytics);
adminRouter.post("/movies", createMovie);
adminRouter.patch("/movies/:movieId", updateMovie);
adminRouter.delete("/movies/:movieId", deleteMovie);
adminRouter.delete("/reviews/:reviewId", moderateReview);
