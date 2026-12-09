import { NavLink, Link, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { Leaf } from "lucide-react";
import { CLINIC_CONFIG } from "../config";
import { ActionLink } from "./Button";

const NAV_LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/services", label: "Services", end: false },
  { to: "/about", label: "About", end: false },
  { to: "/reviews", label: "Reviews", end: false },
  { to: "/contact", label: "Contact", end: false },
];

function isActivePath(pathname: string, to: string, end: boolean) {
  return end ? pathname === to : pathname.startsWith(to);
}

export function Navbar() {
  const { pathname } = useLocation();
  const reduceMotion = useReducedMotion();

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F8F5EF]/90 backdrop-blur-md border-b border-[#2B2F2A]/8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="h-16 md:h-[72px] flex items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 font-heading text-lg font-semibold tracking-tight text-[#2B2F2A] whitespace-nowrap min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B6B54]"
          >
            <span
              aria-hidden="true"
              className="w-8 h-8 rounded-full bg-[#E9DFD2] border border-[#8A9A82]/35 flex items-center justify-center shrink-0"
            >
              <Leaf className="w-4 h-4 text-[#5B6B54]" strokeWidth={1.75} />
            </span>
            <span>{CLINIC_CONFIG.clinicName}</span>
          </Link>

          {/* Tabs (desktop): centered pill tabs */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1 rounded-full bg-[#E9DFD2]/65 p-1"
          >
            {NAV_LINKS.map((item) => {
              const active = isActivePath(pathname, item.to, item.end);
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className="relative rounded-full px-4 py-1.5 text-sm font-medium whitespace-nowrap min-h-[44px] inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B6B54]"
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-white shadow-[0_2px_8px_rgba(43,47,42,0.08)]"
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { duration: 0.24, ease: [0.16, 1, 0.3, 1] }
                      }
                    />
                  )}
                  <span
                    className={`relative z-10 transition-colors duration-200 ${
                      active
                        ? "text-[#2B2F2A] font-semibold"
                        : "text-[#2B2F2A]/75 hover:text-[#2B2F2A]"
                    }`}
                  >
                    {item.label}
                  </span>
                </NavLink>
              );
            })}
          </nav>

          <div className="shrink-0">
            <ActionLink
              variant="primary"
              to="/contact"
              className="px-5 py-2 text-xs sm:text-sm"
            >
              <span>Book Appointment</span>
            </ActionLink>
          </div>
        </div>

        {/* Tabs (mobile): horizontally scrollable tab row, always visible */}
        <nav
          aria-label="Primary navigation (mobile)"
          className="md:hidden -mx-4 px-4 pb-2.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <div className="flex items-center gap-1 w-max rounded-full bg-[#E9DFD2]/70 p-1">
            {NAV_LINKS.map((item) => {
              const active = isActivePath(pathname, item.to, item.end);
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className="relative rounded-full px-3.5 py-2 text-[13px] font-medium whitespace-nowrap min-h-[44px] inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B6B54]"
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill-mobile"
                      className="absolute inset-0 rounded-full bg-white shadow-[0_2px_8px_rgba(43,47,42,0.08)]"
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { duration: 0.24, ease: [0.16, 1, 0.3, 1] }
                      }
                    />
                  )}
                  <span
                    className={`relative z-10 ${
                      active
                        ? "text-[#2B2F2A] font-semibold"
                        : "text-[#2B2F2A]/75"
                    }`}
                  >
                    {item.label}
                  </span>
                </NavLink>
              );
            })}
          </div>
        </nav>
      </div>
    </header>
  );
}
