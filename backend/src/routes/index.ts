import { Router } from "express";
import { adminRouter } from "./admin.routes.js";
import { authRouter } from "./auth.routes.js";
import { commentRouter } from "./comment.routes.js";
import { movieRouter } from "./movie.routes.js";
import { reviewRouter } from "./review.routes.js";
import { userRouter } from "./user.routes.js";
import { watchlistRouter } from "./watchlist.routes.js";

export const apiRouter = Router();

apiRouter.use("/auth", authRouter);
apiRouter.use("/movies", movieRouter);
apiRouter.use("/reviews", reviewRouter);
apiRouter.use("/comments", commentRouter);
apiRouter.use("/watchlist", watchlistRouter);
apiRouter.use("/users", userRouter);
apiRouter.use("/admin", adminRouter);
