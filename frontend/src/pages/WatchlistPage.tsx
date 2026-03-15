import { useQuery } from "@tanstack/react-query";
import { CheckCircle2, Sparkles } from "lucide-react";
import { MovieRow } from "../components/MovieRow";
import { SectionHeading } from "../components/SectionHeading";
import { getMovies } from "../services/api";
import { CinematicLoader } from "../components/CinematicLoader";
import { GlassPanel } from "../components/GlassPanel";

export function WatchlistPage() {
  const moviesQuery = useQuery({ queryKey: ["watchlist-movies"], queryFn: () => getMovies() });

  if (moviesQuery.isLoading) {
    return <CinematicLoader />;
  }

  const watchlist = (moviesQuery.data ?? []).slice(0, 3);

  return (
    <div className="space-y-8 pb-12">
      <SectionHeading
        eyebrow="Watchlist"
        title="Saved, watched, and queued"
        description="Users can save movies, mark them watched, and pull recommendations from that history."
      />
      <div className="grid gap-5 md:grid-cols-2">
        <GlassPanel>
          <CheckCircle2 className="h-5 w-5 text-neonRed" />
          <p className="mt-6 text-xs uppercase tracking-[0.3em] text-soft">Watched this week</p>
          <p className="mt-3 font-display text-3xl uppercase tracking-[0.08em] text-white">07</p>
        </GlassPanel>
        <GlassPanel>
          <Sparkles className="h-5 w-5 text-neonPurple" />
          <p className="mt-6 text-xs uppercase tracking-[0.3em] text-soft">Fresh recommendations</p>
          <p className="mt-3 font-display text-3xl uppercase tracking-[0.08em] text-white">12</p>
        </GlassPanel>
      </div>
      <MovieRow movies={watchlist} />
    </div>
  );
}
