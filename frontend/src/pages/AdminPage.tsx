import { useQuery } from "@tanstack/react-query";
import { BarChart3, ShieldCheck, Sparkles } from "lucide-react";
import { GlassPanel } from "../components/GlassPanel";
import { SectionHeading } from "../components/SectionHeading";
import { StatsStrip } from "../components/StatsStrip";
import { getAdminOverview, getCommunityFeed, getMovies } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { CinematicLoader } from "../components/CinematicLoader";

export function AdminPage() {
  const { user } = useAuth();
  const statsQuery = useQuery({ queryKey: ["admin-stats"], queryFn: getAdminOverview });
  const moviesQuery = useQuery({ queryKey: ["admin-movies"], queryFn: () => getMovies() });
  const reviewsQuery = useQuery({ queryKey: ["admin-reviews"], queryFn: getCommunityFeed });

  if (statsQuery.isLoading || moviesQuery.isLoading || reviewsQuery.isLoading) {
    return <CinematicLoader />;
  }

  if (user?.role !== "ADMIN") {
    return (
      <GlassPanel>
        <p className="font-display text-2xl uppercase tracking-[0.08em] text-white">Admin access required</p>
        <p className="mt-3 text-soft">This area is reserved for moderators and administrators.</p>
      </GlassPanel>
    );
  }

  return (
    <div className="space-y-8 pb-12">
      <SectionHeading
        eyebrow="Admin Dashboard"
        title="Manage the entire platform"
        description="Upload movies, moderate reviews, inspect analytics, and monitor activity through a deployment-ready operations console."
      />
      {statsQuery.data && <StatsStrip stats={statsQuery.data} />}
      <div className="grid gap-6 lg:grid-cols-3">
        {[
          { icon: ShieldCheck, label: "Moderation queue", value: "11 items" },
          { icon: BarChart3, label: "Top rated titles", value: "Neon Empire" },
          { icon: Sparkles, label: "Trending review", value: "Lena Quartz" }
        ].map((item) => {
          const Icon = item.icon;
          return (
            <GlassPanel key={item.label}>
              <Icon className="h-5 w-5 text-neonRed" />
              <p className="mt-6 text-xs uppercase tracking-[0.3em] text-soft">{item.label}</p>
              <p className="mt-3 font-display text-2xl uppercase tracking-[0.08em] text-white">{item.value}</p>
            </GlassPanel>
          );
        })}
      </div>
      <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <GlassPanel>
          <p className="text-xs uppercase tracking-[0.3em] text-soft">Movie management</p>
          <div className="mt-5 space-y-4">
            {(moviesQuery.data ?? []).map((movie) => (
              <div key={movie.id} className="flex items-center justify-between rounded-[22px] border border-white/10 bg-black/20 px-4 py-4">
                <div>
                  <p className="font-semibold text-white">{movie.title}</p>
                  <p className="text-sm text-soft">{movie.genre.join(" • ")}</p>
                </div>
                <div className="flex gap-3 text-xs uppercase tracking-[0.2em] text-soft">
                  <button type="button">Edit</button>
                  <button type="button">Remove</button>
                </div>
              </div>
            ))}
          </div>
        </GlassPanel>
        <GlassPanel>
          <p className="text-xs uppercase tracking-[0.3em] text-soft">Review moderation</p>
          <div className="mt-5 space-y-4">
            {(reviewsQuery.data ?? []).map((review) => (
              <div key={review.id} className="rounded-[22px] border border-white/10 bg-black/20 p-4">
                <div className="flex items-center justify-between gap-4">
                  <p className="font-semibold text-white">{review.title}</p>
                  <span className="text-xs uppercase tracking-[0.2em] text-soft">{review.userName}</span>
                </div>
                <p className="mt-3 text-sm leading-6 text-soft">{review.reviewText}</p>
              </div>
            ))}
          </div>
        </GlassPanel>
      </div>
    </div>
  );
}
