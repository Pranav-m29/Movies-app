import { motion } from "framer-motion";
import type { Movie } from "../utils/types";
import { MovieCard } from "./MovieCard";

interface MovieRowProps {
  movies: Movie[];
}

export function MovieRow({ movies }: MovieRowProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55 }}
      className="grid gap-6 md:grid-cols-2 xl:grid-cols-4"
    >
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </motion.div>
  );
}
