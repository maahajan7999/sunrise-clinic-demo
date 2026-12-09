import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, MessageCircle, Phone } from "lucide-react";
import {
  CLINIC_CONFIG,
  DEMO_REVIEWS_LIST,
  FAQ_ITEMS,
  SERVICES_LIST,
} from "../config";
import { PageMeta } from "../components/PageMeta";
import { Reveal } from "../components/Reveal";
import { BlurText } from "../components/BlurText";
import { ActionAnchor, ActionLink } from "../components/Button";
import { PhotoFrame } from "../components/PhotoFrame";
import { DoctorPhotoPlaceholder } from "../components/DoctorPhotoPlaceholder";
import { ServiceCard } from "../components/ServiceCard";
import { ReviewCard } from "../components/ReviewCard";
import { BookingForm } from "../components/BookingForm";
import { FaqAccordion } from "../components/FaqAccordion";
import { WaveDivider } from "../components/WaveDivider";

const BENEFITS_LIST = [
  "Accurate diagnosis before prescribing unnecessary tests or medicines",
  "Clear explanations of reports, prescriptions, and diet plans",
  "Short wait time with organized morning and evening sessions",
  "Structured follow-up for diabetes, blood pressure, and thyroid care",
];

export function HomePage() {
  const featuredServices = SERVICES_LIST.filter((s) => s.featured).slice(0, 6);
  const [reviewPage, setReviewPage] = useState(0);
  const totalReviewPages = Math.ceil(DEMO_REVIEWS_LIST.length / 3);
  const visibleReviews = DEMO_REVIEWS_LIST.slice(
    reviewPage * 3,
    reviewPage * 3 + 3
  );

  return (
    <>
      <PageMeta
        title="Sunrise Family Clinic — Dr. Rohan Verma | Family Physician & Diabetologist (Demo)"
        description="Sunrise Family Clinic in Green Valley, Sample City led by Dr. Rohan Verma (MBBS, MD Medicine, Diploma in Diabetes). Consultations for fever, diabetes, blood pressure, thyroid, and family health."
      />

      {/* Hero Section: Full-width soft wellness gradient + Photo here frame + bottom wave */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F8F5EF] via-[#F2ECE2] to-[#E9DFD2]">
        <div
          aria-hidden="true"
          className="aurora pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#8A9A82]/18 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="aurora-slow pointer-events-none absolute top-10 right-0 w-[28rem] h-[28rem] rounded-full bg-[#8A9A82]/22 blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-12 pb-10 sm:pt-16 sm:pb-12 lg:pt-20 lg:pb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-[#5B6B54]">
                {CLINIC_CONFIG.shortLocation} · {CLINIC_CONFIG.doctorRole}
              </p>
              <h1 className="mt-3 font-heading text-3xl sm:text-4xl lg:text-[48px] font-semibold tracking-[-0.02em] text-[#2B2F2A] leading-[1.12] text-balance">
                <BlurText text="Dependable medical care for your family and long-term health." />
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[#2B2F2A]/80 leading-relaxed max-w-xl">
                {CLINIC_CONFIG.clinicName} is led by{" "}
                <strong className="font-semibold text-[#2B2F2A]">
                  {CLINIC_CONFIG.doctorName}
                </strong>{" "}
                ({CLINIC_CONFIG.doctorCredentials}), offering attentive
                diagnosis and clear treatment plans in a welcoming setting.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-3.5">
                <ActionLink
                  variant="primary"
                  to="/contact"
                  className="px-7 py-3.5 text-sm sm:text-base min-h-[48px]"
                >
                  <span>Book Appointment</span>
                </ActionLink>
                <ActionLink
                  variant="secondary"
                  to="/services"
                  className="px-7 py-3.5 text-sm sm:text-base min-h-[48px]"
                >
                  <span>Explore Services</span>
                </ActionLink>
              </div>
            </div>

            <div className="lg:col-span-5">
              <PhotoFrame
                variant="hero"
                label="Photo here"
                caption={`${CLINIC_CONFIG.clinicName} · Consultation space`}
                className="aspect-[4/3] w-full shadow-[0_14px_40px_rgba(43,47,42,0.08)]"
              />
            </div>
          </div>
        </div>

        <WaveDivider bottomColor="#F8F5EF" accentColor="#8A9A82" />
      </section>

      {/* Services Section: Centered heading + 3x2 rounded cards */}
      <section className="relative overflow-hidden bg-[#F8F5EF] py-16 lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-16 -left-24 w-72 h-72 rounded-full bg-[#E9DFD2]/70 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-10 -right-20 w-80 h-80 rounded-full bg-[#8A9A82]/15 blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-sm font-semibold text-[#5B6B54]">Services</p>
              <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-semibold text-[#2B2F2A] text-balance">
                How We Help You
              </h2>
              <p className="mt-3 text-base text-[#2B2F2A]/75">
                Primary family consultations, fever care, and long-term
                diabetes and blood pressure management.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredServices.map((service, index) => (
              <Reveal key={service.id} delay={index * 0.06}>
                <ServiceCard service={service} centered />
              </Reveal>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-[#5B6B54] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B6B54]"
            >
              <span>View all {SERVICES_LIST.length} services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits + "Healing Starts Here" CTA Banner */}
      <section className="bg-[#F8F5EF] pb-16 lg:pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal>
            <div className="text-center max-w-xl mx-auto">
              <p className="text-sm font-semibold text-[#5B6B54]">Benefits</p>
              <h2 className="mt-1.5 font-heading text-3xl sm:text-4xl font-semibold text-[#2B2F2A] text-balance">
                Feel the Difference After Every Visit
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center rounded-[24px] bg-white p-6 sm:p-10 border border-[#2B2F2A]/8 shadow-[0_10px_32px_rgba(43,47,42,0.05)]">
              <div className="lg:col-span-5">
                <PhotoFrame
                  variant="clinic"
                  label="Photo here"
                  caption="Patient-friendly clinic setting"
                  className="aspect-[4/3] w-full"
                />
              </div>

              <div className="lg:col-span-7">
                <h3 className="font-heading text-2xl sm:text-3xl font-semibold text-[#2B2F2A] leading-snug">
                  Care built on clarity, respect, and steady follow-up
                </h3>
                <p className="mt-3 text-base text-[#2B2F2A]/75 leading-relaxed">
                  Whether you visit for an acute fever or ongoing diabetes
                  guidance, our approach keeps your care transparent and
                  manageable.
                </p>

                <ul className="mt-6 space-y-3.5">
                  {BENEFITS_LIST.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[15px] text-[#2B2F2A]/85"
                    >
                      <CheckCircle2
                        className="w-5 h-5 text-[#5B6B54] shrink-0 mt-0.5"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {/* "Healing Starts Here" CTA banner with gradient */}
          <Reveal delay={0.08}>
            <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#475541] via-[#52624B] to-[#5B6B54] p-8 sm:p-12 lg:p-14 text-center text-white shadow-[0_14px_38px_rgba(43,47,42,0.12)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -left-16 w-64 h-64 rounded-full bg-white/12 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 -right-12 w-72 h-72 rounded-full bg-[#E9DFD2]/30 blur-3xl"
              />

              <div className="relative max-w-2xl mx-auto">
                <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-white">
                  Healing Starts Here
                </h2>
                <p className="mt-3.5 text-base sm:text-lg text-white/90 leading-relaxed">
                  Meet {CLINIC_CONFIG.doctorName} ({CLINIC_CONFIG.doctorCredentials})
                  for attentive family medicine and structured chronic care in{" "}
                  {CLINIC_CONFIG.shortLocation}.
                </p>
                <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
                  <ActionLink variant="onDark" to="/about">
                    <span>Learn More</span>
                  </ActionLink>
                  <ActionAnchor
                    variant="whatsapp"
                    href={CLINIC_CONFIG.WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Book on WhatsApp</span>
                  </ActionAnchor>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Doctor Intro (Cream section) */}
      <section className="bg-[#F8F5EF] pb-16 lg:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-[24px] bg-white p-6 sm:p-10 border border-[#2B2F2A]/8 shadow-[0_8px_28px_rgba(43,47,42,0.05)]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-5">
                  <DoctorPhotoPlaceholder className="aspect-[4/3] lg:aspect-square w-full" />
                </div>

                <div className="lg:col-span-7">
                  <p className="text-sm font-semibold text-[#5B6B54]">
                    Meet your physician
                  </p>
                  <h2 className="mt-2 font-heading text-2xl sm:text-3xl font-semibold text-[#2B2F2A]">
                    {CLINIC_CONFIG.doctorName}
                  </h2>
                  <p className="mt-1 text-base font-medium text-[#2B2F2A]/80">
                    {CLINIC_CONFIG.doctorCredentials} ·{" "}
                    {CLINIC_CONFIG.doctorRole}
                  </p>

                  <p className="mt-5 text-[15px] sm:text-base leading-relaxed text-[#2B2F2A]/80">
                    With postgraduate training in internal medicine (MD Medicine)
                    and specialized certification in diabetes care (Diploma in
                    Diabetes), {CLINIC_CONFIG.doctorName} cares for
                    patients across all ages—from sudden viral fevers and
                    allergies to long-term blood sugar, thyroid, and blood
                    pressure control.
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <ActionLink variant="primary" to="/about">
                      <span>About {CLINIC_CONFIG.doctorName}</span>
                    </ActionLink>
                    <ActionLink variant="ghost" to="/contact">
                      <span>Book Appointment</span>
                    </ActionLink>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Reviews Section on Sand (#E9DFD2) with Wave Dividers */}
      {CLINIC_CONFIG.DEMO_REVIEWS && (
        <section className="bg-[#E9DFD2]">
          <WaveDivider
            topColor="#F8F5EF"
            bottomColor="#E9DFD2"
            accentColor="#8A9A82"
          />
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
            <Reveal>
              <div className="text-center max-w-2xl mx-auto">
                <p className="text-xs font-semibold text-[#45543F]">
                  Sample reviews (demo)
                </p>
                <h2 className="mt-1.5 font-heading text-3xl sm:text-4xl font-semibold text-[#2B2F2A]">
                  Patient Experiences
                </h2>
              </div>
            </Reveal>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {visibleReviews.map((review, index) => (
                <Reveal key={review.id} delay={index * 0.06}>
                  <ReviewCard review={review} elevated={index === 1} />
                </Reveal>
              ))}
            </div>

            {/* Interactive dot pagination + link */}
            <div className="mt-8 flex flex-col items-center gap-4">
              <div
                role="tablist"
                aria-label="Sample review sets"
                className="flex items-center gap-2.5"
              >
                {Array.from({ length: totalReviewPages }).map((_, idx) => {
                  const active = reviewPage === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`Show sample reviews set ${idx + 1}`}
                      onClick={() => setReviewPage(idx)}
                      className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B6B54]"
                    >
                      <span
                        className={`block rounded-full transition-all duration-200 ${
                          active
                            ? "w-6 h-2.5 bg-[#5B6B54]"
                            : "w-2.5 h-2.5 bg-[#2B2F2A]/25 hover:bg-[#2B2F2A]/45"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <Link
                to="/reviews"
                className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-[#45543F] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#45543F]"
              >
                <span>View all {DEMO_REVIEWS_LIST.length} sample reviews</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <WaveDivider
            topColor="#E9DFD2"
            bottomColor="#F8F5EF"
            accentColor="#8A9A82"
          />
        </section>
      )}

      {/* Booking Section: Gradient card with heading + Form card on right */}
      <section className="bg-[#F8F5EF] py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-xl mx-auto mb-10">
              <p className="text-sm font-semibold text-[#5B6B54]">Booking</p>
              <h2 className="mt-1.5 font-heading text-3xl sm:text-4xl font-semibold text-[#2B2F2A]">
                Start Your Healing Journey
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#8A9A82]/30 via-[#F8F5EF] to-[#E9DFD2] p-6 sm:p-10 lg:p-12 border border-[#2B2F2A]/8 shadow-[0_12px_36px_rgba(43,47,42,0.06)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -left-20 w-72 h-72 rounded-full bg-[#8A9A82]/25 blur-3xl"
              />
              <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-5">
                  <span className="inline-flex items-center rounded-full bg-white/85 px-3.5 py-1 text-xs font-semibold text-[#5B6B54] border border-[#8A9A82]/25">
                    Appointments
                  </span>
                  <h3 className="mt-4 font-heading text-2xl sm:text-3xl font-semibold text-[#2B2F2A] leading-snug">
                    Request your preferred session
                  </h3>
                  <p className="mt-3 text-[15px] text-[#2B2F2A]/80 leading-relaxed">
                    {CLINIC_CONFIG.timings.summary}. Choose morning or evening
                    in the form, or reach our desk directly via WhatsApp or
                    phone.
                  </p>
                  <p className="mt-2 text-xs text-[#2B2F2A]/75">
                    {CLINIC_CONFIG.timings.note}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <ActionAnchor
                      variant="whatsapp"
                      href={CLINIC_CONFIG.WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Book on WhatsApp</span>
                    </ActionAnchor>
                    <ActionAnchor
                      variant="secondary"
                      href={CLINIC_CONFIG.phoneHref}
                    >
                      <Phone
                        className="w-4 h-4 text-[#5B6B54]"
                        aria-hidden="true"
                      />
                      <span className="tabular-nums">
                        {CLINIC_CONFIG.phoneDisplay}
                      </span>
                    </ActionAnchor>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="rounded-[24px] bg-white p-6 sm:p-8 border border-[#2B2F2A]/8 shadow-[0_10px_30px_rgba(43,47,42,0.06)]">
                    <BookingForm />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="bg-[#F8F5EF] pb-16 lg:pb-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-sm font-semibold text-[#5B6B54]">FAQ</p>
              <h2 className="mt-1.5 font-heading text-2xl sm:text-3xl font-semibold text-[#2B2F2A] text-balance">
                Frequently Asked Questions
              </h2>
              <p className="mt-2.5 text-base text-[#2B2F2A]/75">
                Quick answers on clinic timings, booking an appointment, and
                preparing for your consultation.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.06} className="mt-10">
            <FaqAccordion items={FAQ_ITEMS} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
