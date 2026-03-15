import { StatusCodes } from "http-status-codes";
import { prisma } from "../config/db.js";
import { commentSchema } from "../models/validators.js";
import { emitNewComment } from "../services/socket.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/httpError.js";

export const createComment = asyncHandler(async (request, response) => {
  if (!request.user) {
    throw new ApiError(StatusCodes.UNAUTHORIZED, "Authentication required");
  }

  const payload = commentSchema.parse(request.body);
  const comment = await prisma.comment.create({
    data: {
      reviewId: payload.reviewId,
      userId: request.user.userId,
      comment: payload.comment,
      parentId: payload.parentId
    },
    include: {
      user: true
    }
  });

  const serializedComment = {
    id: comment.id,
    reviewId: comment.reviewId,
    userId: comment.userId,
    userName: comment.user.username,
    userAvatar: comment.user.avatar ?? "https://i.pravatar.cc/100?img=2",
    comment: comment.comment,
    createdAt: comment.createdAt,
    upvotes: comment.upvotes,
    downvotes: comment.downvotes
  };

  emitNewComment(payload.reviewId, serializedComment);
  response.status(StatusCodes.CREATED).json(serializedComment);
});
