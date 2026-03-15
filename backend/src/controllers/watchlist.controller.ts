import { StatusCodes } from "http-status-codes";
import { prisma } from "../config/db.js";
import { watchlistSchema } from "../models/validators.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/httpError.js";

export const getWatchlist = asyncHandler(async (request, response) => {
  if (!request.user) {
    throw new ApiError(StatusCodes.UNAUTHORIZED, "Authentication required");
  }

  const watchlist = await prisma.watchlist.findMany({
    where: { userId: request.user.userId },
    include: { movie: true },
    orderBy: { updatedAt: "desc" }
  });

  response.json(
    watchlist.map((entry: any) => ({
      id: entry.id,
      status: entry.status,
      movie: {
        ...entry.movie,
        subtitles: entry.movie.subtitleTracks
      }
    }))
  );
});

export const upsertWatchlist = asyncHandler(async (request, response) => {
  if (!request.user) {
    throw new ApiError(StatusCodes.UNAUTHORIZED, "Authentication required");
  }

  const payload = watchlistSchema.parse(request.body);
  const entry = await prisma.watchlist.upsert({
    where: {
      userId_movieId: {
        userId: request.user.userId,
        movieId: payload.movieId
      }
    },
    update: { status: payload.status },
    create: {
      userId: request.user.userId,
      movieId: payload.movieId,
      status: payload.status
    }
  });

  response.status(StatusCodes.CREATED).json(entry);
});

export const updateWatchlistStatus = asyncHandler(async (request, response) => {
  if (!request.user) {
    throw new ApiError(StatusCodes.UNAUTHORIZED, "Authentication required");
  }

  const payload = watchlistSchema.parse({ movieId: request.params.movieId, status: request.body.status });
  const entry = await prisma.watchlist.update({
    where: {
      userId_movieId: {
        userId: request.user.userId,
        movieId: payload.movieId
      }
    },
    data: { status: payload.status }
  });

  response.json(entry);
});
