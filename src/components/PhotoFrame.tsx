import { ImagePlus } from "lucide-react";

interface PhotoFrameProps {
  label?: string;
  caption?: string;
  className?: string;
  variant?: "hero" | "doctor" | "clinic";
}

/**
 * Soft abstract gradient/blob placeholder frame labeled "Photo here".
 * Contains zero stock photos of people so real clinic photography can be dropped in later.
 */
export function PhotoFrame({
  label = "Photo here",
  caption,
  className = "",
  variant = "clinic",
}: PhotoFrameProps) {
  const bgGradient =
    variant === "hero"
      ? "from-[#E9DFD2]/90 via-[#F8F5EF] to-[#8A9A82]/35"
      : variant === "doctor"
        ? "from-[#8A9A82]/25 via-[#F8F5EF] to-[#E9DFD2]/90"
        : "from-[#E9DFD2] via-[#F8F5EF] to-[#8A9A82]/30";

  return (
    <div
      role="img"
      aria-label={caption ? `${label} — ${caption}` : label}
      className={`relative overflow-hidden rounded-[24px] bg-gradient-to-br ${bgGradient} border border-[#2B2F2A]/10 flex flex-col items-center justify-center p-8 text-center select-none ${className}`}
    >
      {/* Abstract organic blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-10 w-44 h-44 rounded-full bg-[#8A9A82]/30 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-12 -left-10 w-48 h-48 rounded-full bg-[#E9DFD2]/90 blur-2xl"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 240 240"
        fill="none"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-25"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M178 36C210 64 222 114 202 154C182 194 126 218 82 204C38 190 18 140 28 96C38 52 80 20 124 18C148 16 164 24 178 36Z"
          fill="#8A9A82"
          fillOpacity="0.28"
        />
      </svg>

      <div className="relative z-10 flex flex-col items-center">
        <div className="w-14 h-14 rounded-full bg-white/90 border border-[#8A9A82]/35 flex items-center justify-center shadow-[0_6px_20px_rgba(43,47,42,0.06)] mb-3.5">
          <ImagePlus
            className="w-6 h-6 text-[#5B6B54]"
            strokeWidth={1.6}
            aria-hidden="true"
          />
        </div>
        <span className="inline-flex items-center rounded-full bg-white/90 px-4 py-1.5 text-sm font-semibold text-[#2B2F2A] shadow-sm border border-[#2B2F2A]/8">
          {label}
        </span>
        {caption && (
          <p className="mt-2.5 text-xs sm:text-sm text-[#2B2F2A]/75 max-w-xs">
            {caption}
          </p>
        )}
      </div>
    </div>
  );
}
