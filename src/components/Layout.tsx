import { useEffect, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { MobileStickyBar } from "./MobileStickyBar";
import { ChatWidget } from "../chatbot/ChatWidget";

export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F5EF] text-[#2B2F2A] relative">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-[#5B6B54] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg focus:outline-2 focus:outline-offset-2 focus:outline-white"
      >
        Skip to main content
      </a>
      <div
        aria-hidden="true"
        className="clinic-grain pointer-events-none fixed inset-0 z-30"
      />
      {!reduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX: progress }}
          className="fixed top-0 left-0 right-0 h-0.5 origin-left bg-[#8A9A82] z-50"
        />
      )}
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.main
          id="main-content"
          tabIndex={-1}
          key={pathname}
          initial={reduceMotion ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0 }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { duration: 0.24, ease: [0.16, 1, 0.3, 1] }
          }
          className="flex-1 pb-16 md:pb-0 focus:outline-none"
        >
          {children}
        </motion.main>
      </AnimatePresence>
      <div className="pb-16 md:pb-0">
        <Footer />
      </div>
      <MobileStickyBar />
      <ChatWidget />
    </div>
  );
}
