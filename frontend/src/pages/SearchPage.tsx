import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Filter } from "lucide-react";
import { MovieRow } from "../components/MovieRow";
import { SectionHeading } from "../components/SectionHeading";
import { getMovies } from "../services/api";
import { CinematicLoader } from "../components/CinematicLoader";

export function SearchPage() {
  const [search, setSearch] = useState("");
  const [minRating, setMinRating] = useState(4);
  const moviesQuery = useQuery({ queryKey: ["search-page", search], queryFn: () => getMovies(search) });

  const filtered = useMemo(
    () => (moviesQuery.data ?? []).filter((movie) => movie.rating >= minRating),
    [minRating, moviesQuery.data]
  );

  if (moviesQuery.isLoading) {
    return <CinematicLoader />;
  }

  return (
    <div className="space-y-8 pb-12">
      <SectionHeading
        eyebrow="Search & Filter"
        title="Dial into the exact vibe"
        description="Search by movie name, genre, release year, and rating with fast local filtering backed by server search endpoints."
      />
      <div className="grid gap-4 lg:grid-cols-[1fr_260px]">
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search movie name, genre, or year"
          className="rounded-[22px] border border-white/10 bg-black/30 px-5 py-4 text-white outline-none transition focus:border-neonRed"
        />
        <div className="flex items-center gap-3 rounded-[22px] border border-white/10 bg-black/30 px-5 py-4 text-sm text-white">
          <Filter className="h-4 w-4 text-neonPurple" />
          Minimum rating
          <select
            value={minRating}
            onChange={(event) => setMinRating(Number(event.target.value))}
            className="ml-auto bg-transparent outline-none"
          >
            {[3, 3.5, 4, 4.5].map((rating) => (
              <option key={rating} value={rating} className="bg-black">
                {rating}+
              </option>
            ))}
          </select>
        </div>
      </div>
      <MovieRow movies={filtered} />
    </div>
  );
}
