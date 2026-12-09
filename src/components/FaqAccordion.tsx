import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "../config";

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  const reduceMotion = useReducedMotion();
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const total = items.length;
    if (total === 0) return;

    let nextIndex: number | null = null;
    if (e.key === "ArrowDown") {
      nextIndex = (index + 1) % total;
    } else if (e.key === "ArrowUp") {
      nextIndex = (index - 1 + total) % total;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = total - 1;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      buttonRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openId === item.id;
        const triggerId = `${item.id}-trigger`;
        const panelId = `${item.id}-panel`;

        return (
          <div
            key={item.id}
            className="rounded-[24px] bg-white border border-[#2B2F2A]/8 shadow-[0_6px_22px_rgba(43,47,42,0.04)] overflow-hidden"
          >
            <button
              ref={(el) => {
                buttonRefs.current[idx] = el;
              }}
              id={triggerId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className="w-full min-h-[56px] flex items-center justify-between gap-4 px-6 py-4 text-left font-heading text-base font-semibold text-[#2B2F2A] hover:bg-[#E9DFD2]/30 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#5B6B54]"
            >
              <span>{item.question}</span>
              <ChevronDown
                className={`w-5 h-5 text-[#5B6B54] shrink-0 transition-transform duration-200 ease-out motion-reduce:transition-none ${
                  isOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  initial={reduceMotion ? false : { opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : { duration: 0.22, ease: "easeOut" }
                  }
                >
                  <div className="px-6 pb-5 pt-3 text-[15px] leading-relaxed text-[#2B2F2A]/85 border-t border-[#2B2F2A]/8 tabular-nums">
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
