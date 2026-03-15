import { Star } from "lucide-react";
import { cn } from "../utils/cn";

interface RatingStarsProps {
  value: number;
  editable?: boolean;
  onChange?: (value: number) => void;
}

export function RatingStars({ value, editable = false, onChange }: RatingStarsProps) {
  return (
    <div className="flex items-center gap-2">
      {[1, 2, 3, 4, 5].map((star) => {
        const active = star <= Math.round(value);
        return (
          <button
            key={star}
            type="button"
            disabled={!editable}
            onClick={() => onChange?.(star)}
            className={cn(
              "transition duration-300",
              editable && "hover:scale-110",
              !editable && "cursor-default"
            )}
          >
            <Star
              className={cn(
                "h-5 w-5",
                active ? "fill-neonRed text-neonRed drop-shadow-[0_0_10px_rgba(255,0,60,0.55)]" : "text-white/20"
              )}
            />
          </button>
        );
      })}
    </div>
  );
}
