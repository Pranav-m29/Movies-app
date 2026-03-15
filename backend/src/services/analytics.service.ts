import { prisma } from "../config/db.js";

export async function getPlatformAnalytics() {
  const [totalUsers, activeUsers, totalReviews, totalStreams, topRatedMovies, trendingReviews] = await Promise.all([
    prisma.user.count(),
    prisma.watchHistory.groupBy({ by: ["userId"], _count: true }),
    prisma.review.count(),
    prisma.watchHistory.count(),
    prisma.movie.findMany({ orderBy: { rating: "desc" }, take: 5 }),
    prisma.review.findMany({ orderBy: { likesCount: "desc" }, take: 5, include: { user: true, movie: true } })
  ]);

  return {
    totalUsers,
    activeUsers: activeUsers.length,
    totalReviews,
    totalStreams,
    topRatedMovies,
    trendingReviews
  };
}
