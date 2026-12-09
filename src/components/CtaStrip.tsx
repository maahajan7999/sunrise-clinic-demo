import { Calendar, MessageCircle, Phone } from "lucide-react";
import { CLINIC_CONFIG } from "../config";
import { ActionAnchor, ActionLink } from "./Button";

interface CtaStripProps {
  title?: string;
  subtitle?: string;
}

export function CtaStrip({
  title = "Healing Starts Here",
  subtitle = "Schedule a visit with Dr. Rohan Verma for attentive family care, diabetes management, and preventive health guidance.",
}: CtaStripProps) {
  return (
    <section className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#475541] via-[#52624B] to-[#5B6B54] text-white p-8 sm:p-12 shadow-[0_12px_36px_rgba(43,47,42,0.12)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-16 w-64 h-64 rounded-full bg-[#E9DFD2]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -left-16 w-72 h-72 rounded-full bg-white/10 blur-3xl"
      />

      <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="max-w-2xl">
          <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-white text-balance">
            {title}
          </h2>
          <p className="mt-2.5 text-base text-white/90 leading-relaxed">
            {subtitle}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap gap-3 shrink-0">
          <ActionAnchor
            variant="whatsapp"
            href={CLINIC_CONFIG.WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Book on WhatsApp</span>
          </ActionAnchor>
          <ActionAnchor variant="onDark" href={CLINIC_CONFIG.phoneHref}>
            <Phone className="w-4 h-4 text-[#5B6B54]" aria-hidden="true" />
            <span className="tabular-nums">
              Call {CLINIC_CONFIG.phoneDisplay}
            </span>
          </ActionAnchor>
          <ActionLink
            variant="onDark"
            to="/contact"
            className="bg-[#3A4635]/85! text-white! border border-white/45 hover:bg-[#333E2F]!"
          >
            <Calendar className="w-4 h-4" aria-hidden="true" />
            <span>Book Online</span>
          </ActionLink>
        </div>
      </div>
    </section>
  );
}
