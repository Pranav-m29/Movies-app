import { z } from "zod";

export const registerSchema = z.object({
  username: z.string().min(3).max(32),
  email: z.string().email(),
  password: z.string().min(8)
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

export const googleSchema = z.object({
  idToken: z.string().min(10)
});

export const forgotPasswordSchema = z.object({
  email: z.string().email()
});

export const resetPasswordSchema = z.object({
  token: z.string().min(10),
  password: z.string().min(8)
});

export const reviewSchema = z.object({
  movieId: z.string().min(1),
  rating: z.number().min(1).max(5),
  title: z.string().min(3).max(120),
  reviewText: z.string().min(20).max(3000),
  containsSpoilers: z.boolean().optional().default(false)
});

export const commentSchema = z.object({
  reviewId: z.string().min(1),
  comment: z.string().min(2).max(1000),
  parentId: z.string().optional()
});

export const watchlistSchema = z.object({
  movieId: z.string().min(1),
  status: z.enum(["SAVED", "WATCHING", "WATCHED"]).default("SAVED")
});

export const movieSchema = z.object({
  slug: z.string().min(3),
  title: z.string().min(2),
  description: z.string().min(20),
  genre: z.array(z.string()).min(1),
  releaseYear: z.number().int().min(1900).max(2100),
  duration: z.number().int().min(1),
  posterUrl: z.string().url(),
  backdropUrl: z.string().url(),
  videoUrl: z.string().url(),
  trailerUrl: z.string().url().optional(),
  criticScore: z.number().int().min(0).max(100).default(0),
  qualityOptions: z.array(z.string()).min(1),
  subtitleTracks: z.array(
    z.object({
      label: z.string(),
      src: z.string().url(),
      srcLang: z.string()
    })
  ),
  cast: z.array(z.string()).min(1),
  tags: z.array(z.string()).default([]),
  featured: z.boolean().default(false)
});
