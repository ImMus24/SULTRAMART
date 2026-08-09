import { Star, StarHalf } from "lucide-react";
import { cn } from "@/lib/utils";

interface RatingStarsProps {
  rating: number;
  className?: string;
  size?: number;
  showValue?: boolean;
  reviewCount?: number;
}

export function RatingStars({ rating, className, size = 16, showValue = true, reviewCount }: RatingStarsProps) {
  const full = Math.floor(rating);
  const hasHalf = rating - full >= 0.5;

  return (
    <div className={cn("flex items-center gap-1", className)} aria-label={`Rating ${rating} dari 5`}>
      <span className="relative inline-flex" role="img" aria-label={`${rating} dari 5 bintang`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            style={{ width: size, height: size }}
            className={cn(
              "shrink-0",
              i < full ? "fill-amber-400 text-amber-400" : "fill-muted text-muted",
            )}
            aria-hidden
          />
        ))}
        {hasHalf && (
          <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: size / 2 }}>
            <span className="flex gap-0">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  style={{ width: size, height: size }}
                  className="shrink-0 fill-amber-400 text-amber-400"
                  aria-hidden
                />
              ))}
            </span>
          </span>
        )}
      </span>
      {showValue && (
        <span className="text-sm font-semibold text-amber-600 dark:text-amber-400">{rating.toFixed(1)}</span>
      )}
      {reviewCount !== undefined && (
        <span className="text-sm text-muted-foreground">({reviewCount.toLocaleString("id-ID")})</span>
      )}
    </div>
  );
}

export function RatingInput({ value, onChange, size = 32 }: { value: number; onChange: (v: number) => void; size?: number }) {
  return (
    <div className="flex items-center gap-1" role="radiogroup" aria-label="Berikan rating">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          role="radio"
          aria-checked={value >= star}
          aria-label={`${star} bintang`}
          onClick={() => onChange(star)}
          className="transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-ring rounded"
          disabled={star <= value ? false : undefined}
        >
          <Star
            style={{ width: size, height: size }}
            className={star <= value ? "fill-amber-400 text-amber-400" : "fill-muted text-muted"}
          />
        </button>
      ))}
    </div>
  );
}
