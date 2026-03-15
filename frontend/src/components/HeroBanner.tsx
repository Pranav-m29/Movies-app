import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { Link } from "react-router-dom";
import type { Movie } from "../utils/types";
import { GlowButton } from "./GlowButton";

interface HeroBannerProps {
  movie: Movie;
}

export function HeroBanner({ movie }: HeroBannerProps) {
  return (
    <section className="relative overflow-hidden rounded-[36px] border border-white/10">
      <img src={movie.backdropUrl} alt={movie.title} className="h-[560px] w-full object-cover" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(157,0,255,0.24),transparent_35%),linear-gradient(135deg,rgba(10,10,10,0.2),rgba(10,10,10,0.92)_70%)]" />
      <div className="absolute inset-0 bg-hero-grid bg-[size:32px_32px] opacity-[0.07]" />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="absolute inset-0 flex items-end p-8 md:p-12"
      >
        <div className="max-w-3xl space-y-6">
          <div className="flex flex-wrap gap-3">
            {movie.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-black/30 px-4 py-2 text-[10px] uppercase tracking-[0.35em] text-white backdrop-blur"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.5em] text-neonRed">Now Streaming</p>
            <h1 className="max-w-2xl font-display text-4xl uppercase tracking-[0.08em] text-white md:text-6xl">
              {movie.title}
            </h1>
            <p className="max-w-2xl text-base leading-8 text-soft md:text-lg">{movie.description}</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link to={`/watch/${movie.slug}`}>
              <GlowButton className="inline-flex items-center gap-2">
                <Play className="h-4 w-4" />
                Watch Now
              </GlowButton>
            </Link>
            <Link to={`/movies/${movie.slug}`}>
              <GlowButton variant="secondary" className="inline-flex items-center gap-2">
                Explore World
                <ArrowRight className="h-4 w-4" />
              </GlowButton>
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
