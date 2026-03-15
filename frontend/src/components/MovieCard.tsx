import { motion } from "framer-motion";
import { Play, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { formatDuration } from "../utils/format";
import type { Movie } from "../utils/types";

interface MovieCardProps {
  movie: Movie;
}

export function MovieCard({ movie }: MovieCardProps) {
  return (
    <motion.article
      whileHover={{ y: -10, rotateX: 4 }}
      transition={{ type: "spring", stiffness: 220, damping: 20 }}
      className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-black/30 shadow-glass"
    >
      <div className="relative h-[360px] overflow-hidden">
        <img
          src={movie.posterUrl}
          alt={movie.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_20%,rgba(10,10,10,0.9)_100%)]" />
        <div className="absolute inset-x-4 top-4 flex items-center justify-between">
          <span className="rounded-full border border-neonPurple/40 bg-neonPurple/10 px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-white">
            {movie.genre[0]}
          </span>
          <span className="flex items-center gap-1 rounded-full bg-black/40 px-3 py-1 text-xs text-white backdrop-blur">
            <Star className="h-3.5 w-3.5 fill-neonRed text-neonRed" />
            {movie.rating.toFixed(1)}
          </span>
        </div>
        <div className="absolute inset-x-5 bottom-5">
          <div className="mb-4 flex flex-wrap gap-2">
            {movie.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-soft"
              >
                {tag}
              </span>
            ))}
          </div>
          <h3 className="font-display text-xl uppercase tracking-[0.08em] text-white">
            {movie.title}
          </h3>
          <p className="mt-2 text-sm text-soft">
            {movie.releaseYear} • {formatDuration(movie.duration)}
          </p>
        </div>
      </div>

      <div className="absolute inset-0 flex items-end opacity-0 transition duration-300 group-hover:opacity-100">
        <div className="w-full bg-[linear-gradient(180deg,transparent,rgba(10,10,10,0.96))] p-5">
          <p className="line-clamp-3 text-sm leading-6 text-soft">{movie.description}</p>
          <div className="mt-4 flex gap-3">
            <Link
              to={`/watch/${movie.slug}`}
              className="inline-flex items-center gap-2 rounded-full bg-neonRed px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-white shadow-neon"
            >
              <Play className="h-4 w-4" />
              Watch
            </Link>
            <Link
              to={`/movies/${movie.slug}`}
              className="inline-flex items-center rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-[0.24em] text-white"
            >
              Details
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
