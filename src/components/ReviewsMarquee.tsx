import type { ReviewItem } from "../config";
import { ReviewCard } from "./ReviewCard";

interface ReviewsMarqueeProps {
  reviews: ReviewItem[];
}

export function ReviewsMarquee({ reviews }: ReviewsMarqueeProps) {
  return (
    <div
      className="marquee-container relative overflow-hidden py-2 -mx-2 px-2"
      aria-label="Patient feedback carousel"
    >
      <div className="marquee-track">
        <div className="flex items-stretch gap-6 pr-6">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="w-[300px] sm:w-[340px] shrink-0 flex"
            >
              <ReviewCard review={review} />
            </div>
          ))}
        </div>
        <div
          aria-hidden="true"
          className="marquee-duplicate flex items-stretch gap-6 pr-6"
        >
          {reviews.map((review) => (
            <div
              key={`${review.id}-dup`}
              className="w-[300px] sm:w-[340px] shrink-0 flex"
            >
              <ReviewCard review={review} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
