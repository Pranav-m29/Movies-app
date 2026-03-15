import { Router } from "express";
import { featuredMovies, listMovies, movieBySlug, recommendedMovies } from "../controllers/movie.controller.js";
import { authenticate } from "../middleware/auth.middleware.js";

export const movieRouter = Router();

movieRouter.get("/", listMovies);
movieRouter.get("/featured", featuredMovies);
movieRouter.get("/recommendations", authenticate, recommendedMovies);
movieRouter.get("/:slug", movieBySlug);
