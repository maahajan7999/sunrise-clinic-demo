import { useRef, type ReactNode, type MouseEvent } from "react";

/** Cursor-follow glow card (React Bits "Spotlight Card" style). */
export function SpotlightCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div ref={ref} onMouseMove={onMove} className={`group relative overflow-hidden ${className}`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 motion-reduce:hidden motion-reduce:transition-none"
        style={{ background: "radial-gradient(260px circle at var(--mx,50%) var(--my,50%), rgba(138,154,130,0.18), transparent 70%)" }}
      />
      <div className="relative h-full">{children}</div>
    </div>
  );
}
