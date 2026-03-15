import { useQuery } from "@tanstack/react-query";
import { Film, Flame, Radio, Star } from "lucide-react";
import { HeroBanner } from "../components/HeroBanner";
import { MovieRow } from "../components/MovieRow";
import { ReviewCard } from "../components/ReviewCard";
import { SectionHeading } from "../components/SectionHeading";
import { StatsStrip } from "../components/StatsStrip";
import { getAdminOverview, getCommunityFeed, getFeaturedMovies, getMovies } from "../services/api";
import { CinematicLoader } from "../components/CinematicLoader";
import { GlassPanel } from "../components/GlassPanel";

export function HomePage() {
  const featuredQuery = useQuery({ queryKey: ["featured-movies"], queryFn: getFeaturedMovies });
  const libraryQuery = useQuery({ queryKey: ["movies"], queryFn: () => getMovies() });
  const reviewsQuery = useQuery({ queryKey: ["trending-reviews"], queryFn: getCommunityFeed });
  const statsQuery = useQuery({ queryKey: ["dashboard-stats"], queryFn: getAdminOverview });

  if (featuredQuery.isLoading || libraryQuery.isLoading || reviewsQuery.isLoading || statsQuery.isLoading) {
    return <CinematicLoader />;
  }

  const featured = featuredQuery.data ?? [];
  const movies = libraryQuery.data ?? [];
  const reviews = reviewsQuery.data ?? [];
  const stats = statsQuery.data;

  return (
    <div className="space-y-14 pb-12">
      {featured[0] && <HeroBanner movie={featured[0]} />}
      {stats && <StatsStrip stats={stats} />}

      <section className="grid gap-5 lg:grid-cols-3">
        {[
          { icon: Flame, label: "Trending Tonight", value: "18 live rooms" },
          { icon: Radio, label: "Critic Broadcast", value: "9 fresh spotlights" },
          { icon: Film, label: "Continue Watching", value: "4 active titles" }
        ].map((item) => {
          const Icon = item.icon;
          return (
            <GlassPanel key={item.label} className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-soft">{item.label}</p>
                <p className="mt-3 font-display text-2xl uppercase tracking-[0.08em] text-white">{item.value}</p>
              </div>
              <div className="rounded-2xl border border-neonPurple/20 bg-neonPurple/10 p-4 text-neonPurple">
                <Icon className="h-6 w-6" />
              </div>
            </GlassPanel>
          );
        })}
      </section>

      <section className="space-y-8">
        <SectionHeading
          eyebrow="Curated Library"
          title="Featured Watchlist Rows"
          description="Sliding rails and hover-reactive posters shape the home experience into a premium streaming dashboard."
        />
        <MovieRow movies={movies.slice(0, 4)} />
      </section>

      <section className="space-y-8">
        <SectionHeading
          eyebrow="Social Signal"
          title="Trending Reviews"
          description="Critic highlights, community upvotes, and spoiler-aware posts drive the review engine."
        />
        <div className="grid gap-6 lg:grid-cols-2">
          {reviews.slice(0, 4).map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
        <GlassPanel>
          <SectionHeading
            eyebrow="Recommendation Engine"
            title="Built Around Viewing Behavior"
            description="Recommendations can be driven by ratings, watch history, trending momentum, and community activity."
          />
        </GlassPanel>
        <GlassPanel className="space-y-4">
          {["High critic score alignment", "Genre + watch history blend", "Trending rooms and review heat"].map((item) => (
            <div key={item} className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 px-4 py-4">
              <span className="text-sm text-white">{item}</span>
              <Star className="h-4 w-4 fill-neonRed text-neonRed" />
            </div>
          ))}
        </GlassPanel>
      </section>
    </div>
  );
}
