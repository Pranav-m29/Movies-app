import { prisma } from "../config/db.js";

export async function getRecommendedMovies(userId?: string) {
  if (!userId) {
    return prisma.movie.findMany({
      orderBy: [{ rating: "desc" }, { featured: "desc" }],
      take: 8
    });
  }

  const history = await prisma.watchHistory.findMany({
    where: { userId },
    include: { movie: true }
  });

  const topGenres = history.flatMap((entry: any) => entry.movie.genre).slice(0, 3);

  return prisma.movie.findMany({
    where: topGenres.length ? { genre: { hasSome: topGenres } } : undefined,
    orderBy: [{ rating: "desc" }, { featured: "desc" }],
    take: 8
  });
}
