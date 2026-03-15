import { currentUser, dashboardStats, movies, reviews } from "./mockData";
import type { AppUser, DashboardStats, Movie, Review } from "../utils/types";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:4000/api";

async function request<T>(
  path: string,
  init?: RequestInit,
  fallback?: () => T | Promise<T>
): Promise<T> {
  try {
    const response = await fetch(`${API_URL}${path}`, {
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        ...(init?.headers ?? {})
      },
      ...init
    });

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }

    return (await response.json()) as T;
  } catch (error) {
    if (fallback) {
      return fallback();
    }
    throw error;
  }
}

export function getFeaturedMovies() {
  return request<Movie[]>("/movies/featured", undefined, async () =>
    movies.filter((movie) => movie.featured)
  );
}

export function getMovies(query?: string) {
  return request<Movie[]>(
    query ? `/movies?search=${encodeURIComponent(query)}` : "/movies",
    undefined,
    async () => {
      if (!query) {
        return movies;
      }

      const lowered = query.toLowerCase();
      return movies.filter(
        (movie) =>
          movie.title.toLowerCase().includes(lowered) ||
          movie.genre.some((genre) => genre.toLowerCase().includes(lowered)) ||
          String(movie.releaseYear).includes(lowered)
      );
    }
  );
}

export function getMovieBySlug(slug: string) {
  return request<Movie>(`/movies/${slug}`, undefined, async () => {
    const movie = movies.find((entry) => entry.slug === slug);
    if (!movie) {
      throw new Error("Movie not found");
    }
    return movie;
  });
}

export function getMovieReviews(movieId: string) {
  return request<Review[]>(`/reviews/movie/${movieId}`, undefined, async () =>
    reviews.filter((review) => review.movieId === movieId)
  );
}

export function getCommunityFeed() {
  return request<Review[]>("/reviews/trending", undefined, async () => reviews);
}

export function getAdminOverview() {
  return request<DashboardStats>("/admin/analytics", undefined, async () => dashboardStats);
}

export function getProfile() {
  return request<AppUser>("/users/me", undefined, async () => currentUser);
}

export async function signIn(email: string, password: string) {
  return request<{ user: AppUser; accessToken: string }>(
    "/auth/login",
    {
      method: "POST",
      body: JSON.stringify({ email, password })
    },
    async () => ({
      user: currentUser,
      accessToken: "demo-access-token"
    })
  );
}

export async function signUp(username: string, email: string, password: string) {
  return request<{ user: AppUser; accessToken: string }>(
    "/auth/register",
    {
      method: "POST",
      body: JSON.stringify({ username, email, password })
    },
    async () => ({
      user: {
        ...currentUser,
        username,
        email
      },
      accessToken: "demo-access-token"
    })
  );
}
