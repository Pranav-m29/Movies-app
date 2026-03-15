import { Router } from "express";
import { createReview, likeReview, reviewsByMovie, trendingReviews } from "../controllers/review.controller.js";
import { authenticate } from "../middleware/auth.middleware.js";

export const reviewRouter = Router();

reviewRouter.get("/trending", trendingReviews);
reviewRouter.get("/movie/:movieId", reviewsByMovie);
reviewRouter.post("/", authenticate, createReview);
reviewRouter.post("/:reviewId/like", authenticate, likeReview);
