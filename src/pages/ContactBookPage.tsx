import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from "lucide-react";
import { CLINIC_CONFIG } from "../config";
import { PageMeta } from "../components/PageMeta";
import { Reveal } from "../components/Reveal";
import { ActionAnchor } from "../components/Button";
import { BookingForm } from "../components/BookingForm";
import { WaveDivider } from "../components/WaveDivider";

export function ContactBookPage() {
  return (
    <>
      <PageMeta
        title="Contact & Book Appointment — Sunrise Family Clinic (Demo)"
        description="Book an appointment with Dr. Rohan Verma at Sunrise Family Clinic in Green Valley, Sample City via WhatsApp, phone (00000 00000), or online booking form."
      />

      <section className="bg-gradient-to-br from-[#F8F5EF] via-[#F2ECE2] to-[#E9DFD2]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-12 pb-8 sm:pt-16 sm:pb-10">
          <p className="text-sm font-semibold text-[#5B6B54]">
            Contact &amp; Appointment Booking
          </p>
          <h1 className="mt-2 font-heading text-3xl sm:text-4xl font-semibold text-[#2B2F2A] text-balance max-w-3xl">
            Book your visit at {CLINIC_CONFIG.clinicName}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#2B2F2A]/80 max-w-2xl leading-relaxed">
            Message directly on WhatsApp for quick slot confirmation, or submit
            your preferred date and session below.
          </p>
        </div>
        <WaveDivider bottomColor="#F8F5EF" accentColor="#8A9A82" />
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        {/* Booking gradient card matching reference */}
        <Reveal>
          <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#8A9A82]/30 via-[#F8F5EF] to-[#E9DFD2] p-6 sm:p-10 lg:p-12 border border-[#2B2F2A]/8 shadow-[0_12px_36px_rgba(43,47,42,0.06)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left: Option 1 WhatsApp/Call + Clinic Address & Timings */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <span className="inline-flex items-center rounded-full bg-white/85 px-3.5 py-1 text-xs font-semibold text-[#5B6B54] border border-[#8A9A82]/25">
                    Option 1 · Instant Messaging
                  </span>
                  <h2 className="mt-3 font-heading text-2xl font-semibold text-[#2B2F2A]">
                    Start Your Healing Journey
                  </h2>
                  <p className="mt-2 text-sm text-[#2B2F2A]/80 leading-relaxed">
                    For fastest confirmation during morning or evening clinic
                    hours, message us on WhatsApp or call the desk directly.
                  </p>

                  <div className="mt-5 flex flex-col gap-3">
                    <ActionAnchor
                      variant="whatsapp"
                      href={CLINIC_CONFIG.WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3.5"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Book on WhatsApp</span>
                    </ActionAnchor>
                    <ActionAnchor
                      variant="secondary"
                      href={CLINIC_CONFIG.phoneHref}
                      className="w-full py-3.5"
                    >
                      <Phone
                        className="w-4 h-4 text-[#5B6B54]"
                        aria-hidden="true"
                      />
                      <span className="tabular-nums">
                        Call {CLINIC_CONFIG.phoneDisplay}
                      </span>
                    </ActionAnchor>
                  </div>
                </div>

                <div className="rounded-[24px] bg-white/90 p-6 border border-[#2B2F2A]/8 space-y-4">
                  <div className="flex items-start gap-3">
                    <Clock
                      className="w-5 h-5 text-[#5B6B54] shrink-0 mt-0.5"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-heading text-sm font-semibold text-[#2B2F2A]">
                        Consultation Timings
                      </h3>
                      <p className="mt-1 text-sm text-[#2B2F2A]/85">
                        {CLINIC_CONFIG.timings.morning}
                      </p>
                      <p className="mt-0.5 text-sm text-[#2B2F2A]/85">
                        {CLINIC_CONFIG.timings.evening}
                      </p>
                      <p className="mt-1 text-xs text-[#2B2F2A]/75">
                        {CLINIC_CONFIG.timings.note}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#2B2F2A]/10 flex items-start gap-3">
                    <MapPin
                      className="w-5 h-5 text-[#5B6B54] shrink-0 mt-0.5"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-heading text-sm font-semibold text-[#2B2F2A]">
                        Clinic Address
                      </h3>
                      <p className="mt-1 text-sm text-[#2B2F2A]/85 leading-relaxed">
                        {CLINIC_CONFIG.address}
                      </p>
                      <a
                        href={CLINIC_CONFIG.googleMapsLinkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 min-h-[44px] mt-1 text-sm font-semibold text-[#5B6B54] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B6B54]"
                      >
                        <span>Get directions on Google Maps</span>
                        <ExternalLink
                          className="w-3.5 h-3.5"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Option 2 Booking Form */}
              <div className="lg:col-span-7">
                <div className="rounded-[24px] bg-white p-7 sm:p-9 border border-[#2B2F2A]/8 shadow-[0_10px_30px_rgba(43,47,42,0.06)]">
                  <p className="text-xs font-semibold text-[#5B6B54]">
                    Option 2 · Online Request Form
                  </p>
                  <h2 className="mt-1.5 font-heading text-2xl font-semibold text-[#2B2F2A]">
                    Request an Appointment Slot
                  </h2>
                  <p className="mt-2 text-sm text-[#2B2F2A]/80 mb-6">
                    Fill in your details and preferred morning or evening
                    session. Our clinic team will confirm your visit time.
                  </p>

                  <BookingForm />
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Google Maps Embed or Demo Map Placeholder */}
        <Reveal delay={0.08} className="mt-14">
          <div className="rounded-[24px] bg-white p-5 sm:p-7 border border-[#2B2F2A]/8 shadow-[0_8px_26px_rgba(43,47,42,0.05)]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div>
                <h2 className="font-heading text-lg font-semibold text-[#2B2F2A]">
                  Location Map — {CLINIC_CONFIG.shortLocation}
                </h2>
                <p className="text-sm text-[#2B2F2A]/80">
                  {CLINIC_CONFIG.address}
                </p>
              </div>
              <a
                href={CLINIC_CONFIG.googleMapsLinkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-[#5B6B54] hover:underline whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B6B54]"
              >
                <span>Open larger map</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
            <div className="w-full h-72 sm:h-96 rounded-2xl overflow-hidden bg-[#F8F5EF] border border-[#2B2F2A]/10">
              {CLINIC_CONFIG.googleMapsEmbedUrl ? (
                <iframe
                  title={`Google Map showing ${CLINIC_CONFIG.clinicName} in ${CLINIC_CONFIG.shortLocation}`}
                  src={CLINIC_CONFIG.googleMapsEmbedUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div
                  role="img"
                  aria-label={`Demo map placeholder for ${CLINIC_CONFIG.address}`}
                  className="relative w-full h-full flex flex-col items-center justify-center bg-[#F8F5EF] text-[#2B2F2A] p-6 text-center"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(91, 107, 84, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(91, 107, 84, 0.1) 1px, transparent 1px)",
                    backgroundSize: "32px 32px",
                  }}
                >
                  <div className="relative flex items-center justify-center mb-3">
                    <span
                      aria-hidden="true"
                      className="absolute w-10 h-10 rounded-full bg-[#8A9A82]/40 motion-safe:animate-ping"
                    />
                    <span className="relative w-4 h-4 rounded-full bg-[#5B6B54] ring-4 ring-white shadow-sm" />
                  </div>
                  <p className="font-heading text-base font-semibold text-[#2B2F2A]">
                    Demo map
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-[#2B2F2A]/80 max-w-md">
                    {CLINIC_CONFIG.address}
                  </p>
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
