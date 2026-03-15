import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { MovieRow } from "../components/MovieRow";
import { SectionHeading } from "../components/SectionHeading";
import { getMovies } from "../services/api";
import { CinematicLoader } from "../components/CinematicLoader";

export function MovieLibraryPage() {
  const [query, setQuery] = useState("");
  const moviesQuery = useQuery({ queryKey: ["library", query], queryFn: () => getMovies(query) });

  const allGenres = useMemo(() => {
    const genres = new Set<string>();
    (moviesQuery.data ?? []).forEach((movie) => movie.genre.forEach((genre) => genres.add(genre)));
    return Array.from(genres);
  }, [moviesQuery.data]);

  if (moviesQuery.isLoading) {
    return <CinematicLoader />;
  }

  return (
    <div className="space-y-8 pb-12">
      <SectionHeading
        eyebrow="Movie Library"
        title="Search the cinematic archive"
        description="Browse by title, genre, year, and vibe with responsive filters and animated poster cards."
      />
      <div className="grid gap-4 md:grid-cols-[1fr_auto]">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search title, genre, or release year"
          className="w-full rounded-[22px] border border-white/10 bg-black/30 px-5 py-4 text-white outline-none transition focus:border-neonRed"
        />
        <div className="flex flex-wrap gap-3">
          {allGenres.map((genre) => (
            <span key={genre} className="rounded-full border border-white/10 bg-white/5 px-4 py-3 text-xs uppercase tracking-[0.2em] text-soft">
              {genre}
            </span>
          ))}
        </div>
      </div>
      <MovieRow movies={moviesQuery.data ?? []} />
    </div>
  );
}
