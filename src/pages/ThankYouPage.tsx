import { Link, useLocation } from "react-router-dom";
import { ArrowLeft, CheckCircle2, MessageCircle, Phone } from "lucide-react";
import { CLINIC_CONFIG } from "../config";
import { PageMeta } from "../components/PageMeta";
import { ActionAnchor } from "../components/Button";

interface BookingLocationState {
  booking?: {
    name?: string;
    preferredDate?: string;
    preferredSession?: "morning" | "evening";
    concern?: string;
  };
}

export function ThankYouPage() {
  const location = useLocation();
  const state = (location.state as BookingLocationState | null) ?? null;
  const booking = state?.booking;

  return (
    <>
      <PageMeta
        title="Appointment Request Received — Sunrise Family Clinic (Demo)"
        description="Thank you for requesting an appointment with Dr. Rohan Verma at Sunrise Family Clinic in Green Valley, Sample City."
      />

      <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="rounded-[24px] bg-white p-8 sm:p-12 border border-[#2B2F2A]/8 shadow-[0_12px_36px_rgba(43,47,42,0.06)] text-center">
          <div className="w-16 h-16 rounded-full bg-[#E9DFD2]/80 text-[#5B6B54] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" strokeWidth={1.6} aria-hidden="true" />
          </div>

          <h1 className="mt-6 font-heading text-3xl sm:text-4xl font-semibold text-[#2B2F2A]">
            Thank you{booking?.name ? `, ${booking.name}` : ""}
          </h1>
          <p className="mt-3 text-base text-[#2B2F2A]/80 max-w-xl mx-auto leading-relaxed">
            Your appointment request has been recorded. Our clinic desk will
            confirm your consultation time shortly.
          </p>

          {booking && (
            <div className="mt-8 rounded-[24px] bg-[#F8F5EF] border border-[#8A9A82]/25 p-6 text-left max-w-md mx-auto space-y-2 text-sm">
              <p className="font-heading font-semibold text-[#2B2F2A]">
                Requested Summary
              </p>
              {booking.preferredDate && (
                <p className="text-[#2B2F2A]/85">
                  <span className="font-semibold">Date:</span>{" "}
                  <span className="tabular-nums">{booking.preferredDate}</span>
                </p>
              )}
              {booking.preferredSession && (
                <p className="text-[#2B2F2A]/85">
                  <span className="font-semibold">Session:</span>{" "}
                  {booking.preferredSession === "morning"
                    ? "Morning (till 2:00 PM)"
                    : "Evening (from 6:00 PM)"}
                </p>
              )}
              {booking.concern && (
                <p className="text-[#2B2F2A]/85">
                  <span className="font-semibold">Concern:</span>{" "}
                  {booking.concern}
                </p>
              )}
            </div>
          )}

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <ActionAnchor
              variant="whatsapp"
              href={CLINIC_CONFIG.WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Message on WhatsApp</span>
            </ActionAnchor>
            <ActionAnchor
              variant="secondary"
              href={CLINIC_CONFIG.phoneHref}
              className="w-full sm:w-auto"
            >
              <Phone className="w-4 h-4 text-[#5B6B54]" aria-hidden="true" />
              <span className="tabular-nums">
                Call {CLINIC_CONFIG.phoneDisplay}
              </span>
            </ActionAnchor>
          </div>

          <div className="mt-8 pt-6 border-t border-[#2B2F2A]/10">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-[#5B6B54] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B6B54]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
