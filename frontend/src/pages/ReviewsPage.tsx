import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { GlowButton } from "../components/GlowButton";
import { GlassPanel } from "../components/GlassPanel";
import { RatingStars } from "../components/RatingStars";
import { ReviewCard } from "../components/ReviewCard";
import { SectionHeading } from "../components/SectionHeading";
import { getCommunityFeed } from "../services/api";
import { CinematicLoader } from "../components/CinematicLoader";

export function ReviewsPage() {
  const [rating, setRating] = useState(4);
  const reviewsQuery = useQuery({ queryKey: ["reviews-page"], queryFn: getCommunityFeed });

  if (reviewsQuery.isLoading) {
    return <CinematicLoader />;
  }

  return (
    <div className="space-y-8 pb-12">
      <SectionHeading
        eyebrow="Reviews & Ratings"
        title="Post long-form reactions"
        description="Each title supports one-to-five star ratings, detailed reviews, and critic/community highlights."
      />
      <GlassPanel className="space-y-5">
        <p className="text-xs uppercase tracking-[0.3em] text-soft">Write a review</p>
        <RatingStars value={rating} editable onChange={setRating} />
        <input
          placeholder="Review title"
          className="w-full rounded-[20px] border border-white/10 bg-black/20 px-4 py-4 text-white outline-none"
        />
        <textarea
          placeholder="What worked, what didn't, and who should watch it?"
          className="h-32 w-full rounded-[20px] border border-white/10 bg-black/20 px-4 py-4 text-white outline-none"
        />
        <GlowButton>Publish Review</GlowButton>
      </GlassPanel>
      <div className="grid gap-6 lg:grid-cols-2">
        {(reviewsQuery.data ?? []).map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>
    </div>
  );
}
