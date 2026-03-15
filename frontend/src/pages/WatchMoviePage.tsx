import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { GlassPanel } from "../components/GlassPanel";
import { SectionHeading } from "../components/SectionHeading";
import { VideoPlayer } from "../components/VideoPlayer";
import { getMovieBySlug, getMovies } from "../services/api";
import { CinematicLoader } from "../components/CinematicLoader";
import { MovieRow } from "../components/MovieRow";

export function WatchMoviePage() {
  const { slug = "" } = useParams();
  const movieQuery = useQuery({ queryKey: ["watch-movie", slug], queryFn: () => getMovieBySlug(slug) });
  const libraryQuery = useQuery({ queryKey: ["watch-movie-library"], queryFn: () => getMovies() });

  if (movieQuery.isLoading || libraryQuery.isLoading) {
    return <CinematicLoader />;
  }

  if (!movieQuery.data) {
    return null;
  }

  const movie = movieQuery.data;
  const recommendations = (libraryQuery.data ?? []).filter((entry) => entry.id !== movie.id).slice(0, 4);

  return (
    <div className="space-y-10 pb-12">
      <VideoPlayer movie={movie} />
      <section className="grid gap-6 xl:grid-cols-[1fr_0.7fr]">
        <GlassPanel>
          <SectionHeading
            eyebrow="Playback Details"
            title="Custom player controls"
            description="The player supports play/pause, fullscreen, subtitle toggling, and quality switching through a branded cinematic control bar."
          />
        </GlassPanel>
        <GlassPanel className="space-y-4">
          {movie.cast.map((member) => (
            <div key={member} className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 px-4 py-4 text-sm text-white">
              <span>{member}</span>
              <span className="text-soft">Cast</span>
            </div>
          ))}
        </GlassPanel>
      </section>
      <section className="space-y-8">
        <SectionHeading
          eyebrow="Up Next"
          title="Recommended after this stream"
          description="Suggestions are informed by watch history, genre affinity, and trending score."
        />
        <MovieRow movies={recommendations} />
      </section>
    </div>
  );
}
