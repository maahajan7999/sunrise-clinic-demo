import { motion, useReducedMotion } from "motion/react";

/** Word-by-word blur-in headline (React Bits "Blur Text" style). */
export function BlurText({ text, className = "" }: { text: string; className?: string }) {
  const reduce = useReducedMotion();
  if (reduce) return <span className={className}>{text}</span>;
  return (
    <span className={className} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className="inline-block mr-[0.25em]"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.04 * i, ease: "easeOut" }}
        >
          {w}
        </motion.span>
      ))}
    </span>
  );
}
