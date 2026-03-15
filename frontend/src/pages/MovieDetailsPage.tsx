import { useQuery } from "@tanstack/react-query";
import { Play, ShieldAlert, Star } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { CommentSection } from "../components/CommentSection";
import { GlowButton } from "../components/GlowButton";
import { GlassPanel } from "../components/GlassPanel";
import { RatingStars } from "../components/RatingStars";
import { ReviewCard } from "../components/ReviewCard";
import { SectionHeading } from "../components/SectionHeading";
import { getMovieBySlug, getMovieReviews } from "../services/api";
import { CinematicLoader } from "../components/CinematicLoader";
import { formatDuration } from "../utils/format";

export function MovieDetailsPage() {
  const { slug = "" } = useParams();
  const movieQuery = useQuery({ queryKey: ["movie", slug], queryFn: () => getMovieBySlug(slug) });
  const reviewsQuery = useQuery({
    queryKey: ["movie-reviews", movieQuery.data?.id],
    queryFn: () => getMovieReviews(movieQuery.data!.id),
    enabled: Boolean(movieQuery.data?.id)
  });

  if (movieQuery.isLoading || reviewsQuery.isLoading) {
    return <CinematicLoader />;
  }

  if (!movieQuery.data) {
    return null;
  }

  const movie = movieQuery.data;
  const movieReviews = reviewsQuery.data ?? [];

  return (
    <div className="space-y-10 pb-12">
      <section className="grid gap-8 xl:grid-cols-[0.7fr_1.3fr]">
        <div className="overflow-hidden rounded-[30px] border border-white/10">
          <img src={movie.posterUrl} alt={movie.title} className="h-full w-full object-cover" />
        </div>
        <GlassPanel className="space-y-6 bg-white/[0.04]">
          <div className="flex flex-wrap gap-3">
            {movie.tags.map((tag) => (
              <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[10px] uppercase tracking-[0.3em] text-soft">
                {tag}
              </span>
            ))}
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.5em] text-neonRed">Movie Detail</p>
            <h1 className="mt-4 font-display text-4xl uppercase tracking-[0.08em] text-white md:text-5xl">{movie.title}</h1>
            <p className="mt-4 max-w-3xl text-base leading-8 text-soft">{movie.description}</p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-soft">
            <span>{movie.releaseYear}</span>
            <span>{formatDuration(movie.duration)}</span>
            <span>{movie.genre.join(" • ")}</span>
            <span className="inline-flex items-center gap-2 text-white">
              <Star className="h-4 w-4 fill-neonRed text-neonRed" />
              {movie.rating.toFixed(1)} / 5
            </span>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link to={`/watch/${movie.slug}`}>
              <GlowButton className="inline-flex items-center gap-2">
                <Play className="h-4 w-4" />
                Start Streaming
              </GlowButton>
            </Link>
            <GlowButton variant="secondary">Save to Watchlist</GlowButton>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <GlassPanel className="p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-soft">Average Rating</p>
              <div className="mt-3 flex items-center gap-3">
                <RatingStars value={movie.rating} />
                <span className="font-display text-2xl text-white">{movie.rating.toFixed(1)}</span>
              </div>
            </GlassPanel>
            <GlassPanel className="p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-soft">Critic Score</p>
              <p className="mt-3 font-display text-2xl text-white">{movie.criticScore}</p>
            </GlassPanel>
            <GlassPanel className="p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-soft">Spoiler Controls</p>
              <p className="mt-3 inline-flex items-center gap-2 text-sm text-white"><ShieldAlert className="h-4 w-4 text-yellow-300" /> Hidden by default</p>
            </GlassPanel>
          </div>
        </GlassPanel>
      </section>

      <section className="space-y-8">
        <SectionHeading
          eyebrow="Review Network"
          title="Critic highlights and community takes"
          description="Users can post long-form reviews, rate each film from one to five stars, and discuss them in spoiler-aware comment threads."
        />
        <div className="grid gap-6 lg:grid-cols-2">
          {movieReviews.map((review) => (
            <div key={review.id} className="space-y-4">
              <ReviewCard review={review} />
              <CommentSection reviewId={review.id} initialComments={review.comments} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
