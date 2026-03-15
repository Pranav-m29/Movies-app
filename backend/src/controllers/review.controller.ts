import { prisma } from "../config/db.js";
import { reviewSchema } from "../models/validators.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/httpError.js";
import { StatusCodes } from "http-status-codes";

const reviewInclude = {
  user: true,
  comments: {
    include: {
      user: true
    },
    orderBy: { createdAt: "desc" as const }
  }
};

function mapComment(comment: any) {
  return {
    id: comment.id,
    reviewId: comment.reviewId,
    userId: comment.userId,
    userName: comment.user.username,
    userAvatar: comment.user.avatar ?? "https://i.pravatar.cc/100?img=8",
    comment: comment.comment,
    createdAt: comment.createdAt,
    upvotes: comment.upvotes,
    downvotes: comment.downvotes
  };
}

function mapReview(review: any) {
  return {
    id: review.id,
    userId: review.userId,
    userName: review.user.username,
    userAvatar: review.user.avatar ?? "https://i.pravatar.cc/100?img=8",
    movieId: review.movieId,
    rating: review.rating,
    title: review.title,
    reviewText: review.reviewText,
    createdAt: review.createdAt,
    likes: review.likesCount,
    containsSpoilers: review.containsSpoilers,
    criticHighlight: review.user.role === "CRITIC",
    comments: review.comments.map(mapComment)
  };
}

async function recalculateMovieRating(movieId: string) {
  const aggregate = await prisma.review.aggregate({
    where: { movieId },
    _avg: { rating: true }
  });

  await prisma.movie.update({
    where: { id: movieId },
    data: { rating: aggregate._avg.rating ?? 0 }
  });
}

export const trendingReviews = asyncHandler(async (_request, response) => {
  const reviews = await prisma.review.findMany({
    include: reviewInclude,
    orderBy: [{ likesCount: "desc" }, { createdAt: "desc" }],
    take: 10
  });

  response.json(reviews.map(mapReview));
});

export const reviewsByMovie = asyncHandler(async (request, response) => {
  const reviews = await prisma.review.findMany({
    where: { movieId: String(request.params.movieId) },
    include: reviewInclude,
    orderBy: { createdAt: "desc" }
  });

  response.json(reviews.map(mapReview));
});

export const createReview = asyncHandler(async (request, response) => {
  if (!request.user) {
    throw new ApiError(StatusCodes.UNAUTHORIZED, "Authentication required");
  }

  const payload = reviewSchema.parse(request.body);

  const review = await prisma.review.create({
    data: {
      userId: request.user.userId,
      movieId: payload.movieId,
      rating: payload.rating,
      title: payload.title,
      reviewText: payload.reviewText,
      containsSpoilers: payload.containsSpoilers
    },
    include: reviewInclude
  });

  await recalculateMovieRating(payload.movieId);
  response.status(StatusCodes.CREATED).json(mapReview(review));
});

export const likeReview = asyncHandler(async (request, response) => {
  if (!request.user) {
    throw new ApiError(StatusCodes.UNAUTHORIZED, "Authentication required");
  }

  const reviewId = String(request.params.reviewId);
  const existing = await prisma.like.findFirst({
    where: {
      userId: request.user.userId,
      reviewId
    }
  });

  if (existing) {
    await prisma.like.delete({ where: { id: existing.id } });
    await prisma.review.update({
      where: { id: reviewId },
      data: { likesCount: { decrement: 1 } }
    });
    return response.json({ liked: false });
  }

  await prisma.like.create({
    data: {
      userId: request.user.userId,
      reviewId
    }
  });
  await prisma.review.update({
    where: { id: reviewId },
    data: { likesCount: { increment: 1 } }
  });

  return response.json({ liked: true });
});
