import { prisma } from "../config/db.js";
import { getRecommendedMovies } from "../services/recommendation.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/httpError.js";
import { StatusCodes } from "http-status-codes";

function mapMovie(movie: any) {
  return {
    id: movie.id,
    slug: movie.slug,
    title: movie.title,
    description: movie.description,
    genre: movie.genre,
    releaseYear: movie.releaseYear,
    duration: movie.duration,
    posterUrl: movie.posterUrl,
    backdropUrl: movie.backdropUrl,
    videoUrl: movie.videoUrl,
    trailerUrl: movie.trailerUrl,
    rating: movie.rating,
    criticScore: movie.criticScore,
    qualityOptions: movie.qualityOptions,
    subtitles: movie.subtitleTracks,
    cast: movie.cast,
    tags: movie.tags,
    featured: movie.featured
  };
}

export const listMovies = asyncHandler(async (request, response) => {
  const { search, genre, releaseYear, rating, page = "1", pageSize = "12" } = request.query;
  const where: any = {
    AND: [
      search
        ? {
            OR: [
              { title: { contains: String(search), mode: "insensitive" } },
              { description: { contains: String(search), mode: "insensitive" } },
              { genre: { has: String(search) } }
            ]
          }
        : {},
      genre ? { genre: { has: String(genre) } } : {},
      releaseYear ? { releaseYear: Number(releaseYear) } : {},
      rating ? { rating: { gte: Number(rating) } } : {}
    ]
  };

  const movies = await prisma.movie.findMany({
    where,
    orderBy: [{ featured: "desc" }, { rating: "desc" }],
    skip: (Number(page) - 1) * Number(pageSize),
    take: Number(pageSize)
  });

  response.json(movies.map(mapMovie));
});

export const featuredMovies = asyncHandler(async (_request, response) => {
  const movies = await prisma.movie.findMany({
    where: { featured: true },
    orderBy: { rating: "desc" },
    take: 6
  });

  response.json(movies.map(mapMovie));
});

export const movieBySlug = asyncHandler(async (request, response) => {
  const movie = await prisma.movie.findUnique({ where: { slug: String(request.params.slug) } });
  if (!movie) {
    throw new ApiError(StatusCodes.NOT_FOUND, "Movie not found");
  }

  response.json(mapMovie(movie));
});

export const recommendedMovies = asyncHandler(async (request, response) => {
  const movies = await getRecommendedMovies(request.user?.userId);
  response.json(movies.map(mapMovie));
});
