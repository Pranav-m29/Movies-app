import { Router } from "express";
import { getWatchlist, updateWatchlistStatus, upsertWatchlist } from "../controllers/watchlist.controller.js";
import { authenticate } from "../middleware/auth.middleware.js";

export const watchlistRouter = Router();

watchlistRouter.use(authenticate);
watchlistRouter.get("/", getWatchlist);
watchlistRouter.post("/", upsertWatchlist);
watchlistRouter.patch("/:movieId", updateWatchlistStatus);
