interface WaveDividerProps {
  topColor?: string;
  bottomColor?: string;
  accentColor?: string;
  flip?: boolean;
}

/** Layered organic SVG wave divider inspired by soft wellness layouts. */
export function WaveDivider({
  topColor = "transparent",
  bottomColor = "#F8F5EF",
  accentColor = "#8A9A82",
  flip = false,
}: WaveDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden leading-none pointer-events-none select-none ${
        flip ? "rotate-180" : ""
      }`}
      style={{ backgroundColor: topColor }}
    >
      <svg
        viewBox="0 0 1440 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-12 sm:h-16 md:h-20 block"
        preserveAspectRatio="none"
      >
        <path
          d="M0 44C210 92 430 8 720 44C1010 80 1230 14 1440 48V110H0V44Z"
          fill={accentColor}
          fillOpacity="0.45"
        />
        <path
          d="M0 64C260 18 520 96 810 62C1090 30 1280 78 1440 52V110H0V64Z"
          fill="#E9DFD2"
          fillOpacity="0.85"
        />
        <path
          d="M0 78C310 104 590 42 910 74C1160 98 1320 68 1440 80V110H0V78Z"
          fill={bottomColor}
        />
      </svg>
    </div>
  );
}
