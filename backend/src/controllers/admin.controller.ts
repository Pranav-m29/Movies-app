import { StatusCodes } from "http-status-codes";
import { prisma } from "../config/db.js";
import { movieSchema } from "../models/validators.js";
import { getPlatformAnalytics } from "../services/analytics.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/httpError.js";

export const analytics = asyncHandler(async (_request, response) => {
  const data = await getPlatformAnalytics();
  response.json(data);
});

export const createMovie = asyncHandler(async (request, response) => {
  const payload = movieSchema.parse(request.body);
  const movie = await prisma.movie.create({ data: payload });
  response.status(StatusCodes.CREATED).json(movie);
});

export const updateMovie = asyncHandler(async (request, response) => {
  const payload = movieSchema.partial().parse(request.body);
  const movie = await prisma.movie.update({
    where: { id: String(request.params.movieId) },
    data: payload
  });
  response.json(movie);
});

export const deleteMovie = asyncHandler(async (request, response) => {
  await prisma.movie.delete({ where: { id: String(request.params.movieId) } });
  response.status(StatusCodes.NO_CONTENT).send();
});

export const moderateReview = asyncHandler(async (request, response) => {
  const action = String(request.body.action ?? "delete");
  if (action !== "delete") {
    throw new ApiError(StatusCodes.BAD_REQUEST, "Unsupported moderation action");
  }

  await prisma.review.delete({ where: { id: String(request.params.reviewId) } });
  response.status(StatusCodes.NO_CONTENT).send();
});
