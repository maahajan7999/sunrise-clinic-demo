import { useId } from "react";

interface AssistantAvatarMarkProps {
  className?: string;
}

/**
 * White line-art stethoscope-heart mark used inside the avatar and launcher.
 */
export function AssistantAvatarMark({
  className = "w-5 h-5",
}: AssistantAvatarMarkProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 19.25C12 19.25 5.25 14.95 5.25 9.75C5.25 7.55 6.95 5.95 9 5.95C10.35 5.95 11.45 6.65 12 7.65C12.55 6.65 13.65 5.95 15 5.95C17.05 5.95 18.75 7.55 18.75 9.75C18.75 14.95 12 19.25 12 19.25Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.4 11.75H10.95L11.75 10.1L12.75 13.1L13.55 11.75H14.75"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface AssistantAvatarProps {
  size?: 28 | 36;
  showOnlineDot?: boolean;
  dotRingClassName?: string;
  className?: string;
}

export function AssistantAvatar({
  size = 36,
  showOnlineDot = true,
  dotRingClassName = "ring-[#5B6B54]",
  className = "",
}: AssistantAvatarProps) {
  const gradientId = useId();
  const sizeClass = size === 28 ? "w-7 h-7" : "w-9 h-9";
  const dotSizeClass = size === 28 ? "w-2 h-2" : "w-2.5 h-2.5";

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center rounded-full ${sizeClass} ${className}`}
      aria-hidden="true"
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full rounded-full shadow-sm"
      >
        <defs>
          <linearGradient
            id={gradientId}
            x1="4"
            y1="2"
            x2="32"
            y2="34"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#8A9A82" />
            <stop offset="100%" stopColor="#53634C" />
          </linearGradient>
        </defs>
        <circle cx="18" cy="18" r="18" fill={`url(#${gradientId})`} />
        <circle
          cx="18"
          cy="18"
          r="17.25"
          stroke="white"
          strokeOpacity="0.22"
          strokeWidth="0.75"
        />
        <path
          d="M18 26.8C18 26.8 9.9 21.6 9.9 15.3C9.9 12.65 11.95 10.75 14.4 10.75C16.05 10.75 17.35 11.6 18 12.8C18.65 11.6 19.95 10.75 21.6 10.75C24.05 10.75 26.1 12.65 26.1 15.3C26.1 21.6 18 26.8 18 26.8Z"
          stroke="#FFFFFF"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M14.7 17.6H16.6L17.6 15.5L18.85 19.3L19.8 17.6H21.3"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {showOnlineDot && (
        <span
          className={`absolute bottom-0 right-0 block ${dotSizeClass} rounded-full bg-[#34C759] ring-2 ${dotRingClassName}`}
        />
      )}
    </span>
  );
}
