import { useQuery } from "@tanstack/react-query";
import { MessageSquareText, Siren, ThumbsUp } from "lucide-react";
import { GlassPanel } from "../components/GlassPanel";
import { ReviewCard } from "../components/ReviewCard";
import { SectionHeading } from "../components/SectionHeading";
import { getCommunityFeed } from "../services/api";
import { CinematicLoader } from "../components/CinematicLoader";

export function CommunityPage() {
  const communityQuery = useQuery({ queryKey: ["community-feed"], queryFn: getCommunityFeed });

  if (communityQuery.isLoading) {
    return <CinematicLoader />;
  }

  const feed = communityQuery.data ?? [];

  return (
    <div className="space-y-8 pb-12">
      <SectionHeading
        eyebrow="Community Discussion"
        title="Live review rooms and spoiler-aware threads"
        description="Real-time sockets can stream comments into active review rooms while moderation and spoiler tags keep discussions readable."
      />
      <div className="grid gap-5 md:grid-cols-3">
        {[
          { icon: MessageSquareText, label: "Open Threads", value: "124" },
          { icon: ThumbsUp, label: "Upvotes Today", value: "18.4k" },
          { icon: Siren, label: "Moderation Alerts", value: "7" }
        ].map((item) => {
          const Icon = item.icon;
          return (
            <GlassPanel key={item.label}>
              <Icon className="h-5 w-5 text-neonPurple" />
              <p className="mt-6 text-xs uppercase tracking-[0.3em] text-soft">{item.label}</p>
              <p className="mt-3 font-display text-3xl uppercase tracking-[0.08em] text-white">{item.value}</p>
            </GlassPanel>
          );
        })}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        {feed.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>
    </div>
  );
}
