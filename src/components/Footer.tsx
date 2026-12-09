import { Link } from "react-router-dom";
import { Calendar, MapPin, MessageCircle, Phone } from "lucide-react";
import { CLINIC_CONFIG } from "../config";

export function Footer() {
  const linkClass =
    "inline-flex items-center min-h-[44px] py-1 text-sm text-[#2B2F2A]/85 hover:text-[#2B2F2A] hover:underline transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B6B54]";

  const socialBtnClass =
    "inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/85 border border-[#2B2F2A]/12 text-[#2B2F2A] hover:bg-white hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 motion-reduce:transition-none transition-[transform,background-color] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#45543F]";

  return (
    <footer className="bg-[#E9DFD2] text-[#2B2F2A] border-t border-[#2B2F2A]/10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {/* Column 1: Contact */}
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                to="/"
                className="font-heading text-base font-semibold text-[#2B2F2A] min-h-[44px] inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B6B54]"
              >
                {CLINIC_CONFIG.clinicName}
              </Link>
              <span
                aria-label="Demonstration site notice"
                className="inline-flex items-center rounded-full bg-[#5B6B54] px-2.5 py-0.5 text-[11px] font-semibold text-white"
              >
                Demo site
              </span>
            </div>
            <h2 className="mt-2 font-heading text-sm font-semibold text-[#2B2F2A]">
              Contact
            </h2>
            <p className="mt-2 text-sm text-[#2B2F2A]/80 leading-relaxed">
              {CLINIC_CONFIG.address}
            </p>
            <a
              href={CLINIC_CONFIG.phoneHref}
              className="inline-flex items-center min-h-[44px] mt-1 text-sm font-semibold text-[#2B2F2A] hover:underline tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B6B54]"
            >
              {CLINIC_CONFIG.phoneDisplay}
            </a>
            <div>
              <a
                href={CLINIC_CONFIG.googleMapsLinkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-[44px] text-sm font-medium text-[#45543F] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#45543F]"
              >
                Open in Google Maps
              </a>
            </div>
          </div>

          {/* Column 2: Hours */}
          <div>
            <h2 className="font-heading text-sm font-semibold text-[#2B2F2A]">
              Hours
            </h2>
            <div className="mt-3 space-y-2 text-sm text-[#2B2F2A]/80">
              <p>{CLINIC_CONFIG.timings.morning}</p>
              <p>{CLINIC_CONFIG.timings.evening}</p>
              <p className="text-xs text-[#2B2F2A]/75 pt-1 leading-relaxed">
                {CLINIC_CONFIG.timings.note}
              </p>
            </div>
          </div>

          {/* Column 3: Links */}
          <div>
            <h2 className="font-heading text-sm font-semibold text-[#2B2F2A]">
              Links
            </h2>
            <ul className="mt-2 space-y-0.5">
              <li>
                <Link to="/" className={linkClass}>
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className={linkClass}>
                  Services
                </Link>
              </li>
              <li>
                <Link to="/about" className={linkClass}>
                  About {CLINIC_CONFIG.doctorName}
                </Link>
              </li>
              <li>
                <Link to="/reviews" className={linkClass}>
                  Reviews
                </Link>
              </li>
              <li>
                <Link to="/contact" className={linkClass}>
                  Contact &amp; Book
                </Link>
              </li>
              <li>
                <Link to="/privacy" className={linkClass}>
                  Privacy
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Social / Quick Connect */}
          <div>
            <h2 className="font-heading text-sm font-semibold text-[#2B2F2A]">
              Connect
            </h2>
            <p className="mt-3 text-sm text-[#2B2F2A]/80">
              Reach {CLINIC_CONFIG.doctorName} ({CLINIC_CONFIG.doctorCredentials})
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <a
                href={CLINIC_CONFIG.WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message on WhatsApp"
                className={socialBtnClass}
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={CLINIC_CONFIG.phoneHref}
                aria-label={`Call ${CLINIC_CONFIG.phoneDisplay}`}
                className={socialBtnClass}
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={CLINIC_CONFIG.googleMapsLinkUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Clinic directions on Google Maps"
                className={socialBtnClass}
              >
                <MapPin className="w-4 h-4" aria-hidden="true" />
              </a>
              <Link
                to="/contact"
                aria-label="Book Appointment"
                className={socialBtnClass}
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#2B2F2A]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#2B2F2A]/80">
          <p className="leading-relaxed">
            This website is for information only and not a substitute for
            medical advice. In an emergency, call your nearest hospital.
          </p>
          <p className="shrink-0">
            &copy; {new Date().getFullYear()} {CLINIC_CONFIG.clinicName}.
          </p>
        </div>
      </div>
    </footer>
  );
}
