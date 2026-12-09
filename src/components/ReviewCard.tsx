import { Star } from "lucide-react";
import type { ReviewItem } from "../config";

interface ReviewCardProps {
  review: ReviewItem;
  elevated?: boolean;
}

function getInitial(author: string): string {
  const parts = author.trim().split(/\s+/);
  if (parts.length > 1 && parts[0].toLowerCase() === "patient") {
    return parts[1].charAt(0).toUpperCase();
  }
  return author.trim().charAt(0).toUpperCase() || "P";
}

export function ReviewCard({ review, elevated = false }: ReviewCardProps) {
  const initial = getInitial(review.author);

  return (
    <article
      className={`h-full flex flex-col justify-between rounded-[24px] bg-white p-7 border border-[#2B2F2A]/8 text-center items-center transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 motion-reduce:transition-none ${
        elevated
          ? "shadow-[0_14px_36px_rgba(43,47,42,0.09)]"
          : "shadow-[0_8px_26px_rgba(43,47,42,0.05)]"
      }`}
    >
      <div className="flex flex-col items-center">
        <div
          aria-hidden="true"
          className="w-12 h-12 rounded-full bg-[#E9DFD2] border border-[#8A9A82]/35 text-[#2B2F2A] font-heading text-base font-semibold flex items-center justify-center mb-3"
        >
          {initial}
        </div>
        <p className="font-heading text-base font-semibold text-[#2B2F2A]">
          {review.author}
        </p>
        <p className="text-xs text-[#2B2F2A]/75 mt-0.5">{review.context}</p>

        <p className="mt-4 text-sm leading-relaxed text-[#2B2F2A]/80">
          &ldquo;{review.text}&rdquo;
        </p>
      </div>

      <div
        className="mt-5 flex items-center justify-center gap-1"
        aria-label={`Rated ${review.rating} out of 5 stars`}
      >
        {Array.from({ length: review.rating }).map((_, idx) => (
          <Star
            key={idx}
            className="w-4 h-4 fill-[#C6923A] text-[#C6923A]"
            aria-hidden="true"
          />
        ))}
      </div>
    </article>
  );
}
