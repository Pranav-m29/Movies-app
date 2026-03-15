import { motion } from "framer-motion";
import { MessageCircle, ThumbsUp } from "lucide-react";
import { formatDate, formatNumber } from "../utils/format";
import type { Review } from "../utils/types";
import { GlassPanel } from "./GlassPanel";
import { RatingStars } from "./RatingStars";

interface ReviewCardProps {
  review: Review;
}

export function ReviewCard({ review }: ReviewCardProps) {
  return (
    <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.24 }}>
      <GlassPanel className="h-full border-white/8">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <img
              src={review.userAvatar}
              alt={review.userName}
              className="h-12 w-12 rounded-full border border-neonPurple/40 object-cover"
            />
            <div>
              <h3 className="font-semibold text-white">{review.userName}</h3>
              <p className="text-xs uppercase tracking-[0.3em] text-soft">{formatDate(review.createdAt)}</p>
            </div>
          </div>
          {review.criticHighlight && (
            <span className="rounded-full border border-neonRed/40 bg-neonRed/10 px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-white">
              Critic Highlight
            </span>
          )}
        </div>
        <div className="mt-6 space-y-4">
          <RatingStars value={review.rating} />
          <h4 className="font-display text-lg uppercase tracking-[0.08em] text-white">{review.title}</h4>
          <p className="text-sm leading-7 text-soft">{review.reviewText}</p>
          <div className="flex flex-wrap items-center gap-4 text-sm text-soft">
            <span className="inline-flex items-center gap-2">
              <ThumbsUp className="h-4 w-4 text-neonRed" />
              {formatNumber(review.likes)}
            </span>
            <span className="inline-flex items-center gap-2">
              <MessageCircle className="h-4 w-4 text-neonPurple" />
              {review.comments.length}
            </span>
            {review.containsSpoilers && (
              <span className="rounded-full border border-yellow-400/30 bg-yellow-400/10 px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-yellow-200">
                Spoiler Tagged
              </span>
            )}
          </div>
        </div>
      </GlassPanel>
    </motion.div>
  );
}
