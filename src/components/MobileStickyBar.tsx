import { MessageCircle, Phone } from "lucide-react";
import { CLINIC_CONFIG } from "../config";
import { buttonClasses } from "./Button";

export function MobileStickyBar() {
  return (
    <div
      aria-label="Quick contact actions"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#F8F5EF]/95 backdrop-blur-md border-t border-[#2B2F2A]/10 px-3 py-1.5 shadow-[0_-4px_16px_rgba(43,47,42,0.06)]"
    >
      <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
        <a
          href={CLINIC_CONFIG.phoneHref}
          aria-label={`Call ${CLINIC_CONFIG.phoneDisplay}`}
          className={buttonClasses("secondary", "px-3 py-2 text-sm shadow-none")}
        >
          <Phone className="w-4 h-4 text-[#5B6B54] shrink-0" aria-hidden="true" />
          <span>Call Now</span>
        </a>
        <a
          href={CLINIC_CONFIG.WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClasses("whatsapp", "px-3 py-2 text-sm shadow-none")}
        >
          <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
