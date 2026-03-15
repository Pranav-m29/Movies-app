import { StatusCodes } from "http-status-codes";
import { prisma } from "../config/db.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/httpError.js";

export const me = asyncHandler(async (request, response) => {
  if (!request.user) {
    throw new ApiError(StatusCodes.UNAUTHORIZED, "Authentication required");
  }

  const user = await prisma.user.findUnique({
    where: { id: request.user.userId },
    include: {
      watchHistory: true,
      reviews: true,
      watchlist: true
    }
  });

  if (!user) {
    throw new ApiError(StatusCodes.NOT_FOUND, "User not found");
  }

  response.json({
    id: user.id,
    username: user.username,
    email: user.email,
    avatar: user.avatar ?? "https://i.pravatar.cc/100?img=5",
    role: user.role,
    bio: user.bio ?? "",
    stats: {
      watched: user.watchHistory.length,
      reviews: user.reviews.length,
      following: 224,
      followers: 5800
    }
  });
});
