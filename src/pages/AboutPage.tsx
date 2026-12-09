import { Check, Clock, MapPin } from "lucide-react";
import { CLINIC_CONFIG } from "../config";
import { PageMeta } from "../components/PageMeta";
import { Reveal } from "../components/Reveal";
import { DoctorPhotoPlaceholder } from "../components/DoctorPhotoPlaceholder";
import { ClinicImage } from "../components/ClinicImage";
import { CtaStrip } from "../components/CtaStrip";
import { WaveDivider } from "../components/WaveDivider";

const CREDENTIALS = [
  "MBBS — Bachelor of Medicine and Bachelor of Surgery",
  "MD Medicine — Postgraduate specialization in Internal Medicine",
  "Diploma in Diabetes — Specialized training in Diabetes Management",
];

const CARE_PRINCIPLES = [
  {
    number: "01",
    title: "Listening before prescribing",
    text: "Understanding your daily routine, sleep, food habits, and past reports helps identify the root cause rather than masking symptoms.",
  },
  {
    number: "02",
    title: "Structured diabetes & chronic follow-up",
    text: "Blood sugar and blood pressure plans are adjusted gradually with realistic meal and activity advice suited to everyday households.",
  },
  {
    number: "03",
    title: "Respectful, quiet environment",
    text: "Patients of all ages—children, working adults, and senior citizens—are seen in a hygienic setting with short wait times.",
  },
];

export function AboutPage() {
  return (
    <>
      <PageMeta
        title="About Dr. Rohan Verma — Sunrise Family Clinic (Demo)"
        description="Meet Dr. Rohan Verma (MBBS, MD Medicine, Diploma in Diabetes), Family Physician and Diabetologist at Sunrise Family Clinic in Green Valley, Sample City."
      />

      <section className="bg-gradient-to-br from-[#F8F5EF] via-[#F2ECE2] to-[#E9DFD2]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-12 pb-8 sm:pt-16 sm:pb-10">
          <p className="text-sm font-semibold text-[#5B6B54]">
            About the Clinic &amp; Physician
          </p>
          <h1 className="mt-2 font-heading text-3xl sm:text-4xl font-semibold text-[#2B2F2A] text-balance max-w-3xl">
            Family medicine and diabetes care in {CLINIC_CONFIG.shortLocation}.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#2B2F2A]/80 max-w-2xl leading-relaxed">
            {CLINIC_CONFIG.clinicName} brings primary adult care, child fever
            consultations, and chronic metabolic management into one dependable
            neighborhood practice.
          </p>
        </div>
        <WaveDivider bottomColor="#F8F5EF" accentColor="#8A9A82" />
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <DoctorPhotoPlaceholder className="aspect-[4/4] w-full" />
            </div>

            <div className="lg:col-span-7">
              <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-[#2B2F2A]">
                {CLINIC_CONFIG.doctorName}
              </h2>
              <p className="mt-1 text-base font-medium text-[#5B6B54]">
                {CLINIC_CONFIG.doctorRole}
              </p>

              <p className="mt-5 text-[15px] sm:text-base leading-relaxed text-[#2B2F2A]/80">
                {CLINIC_CONFIG.doctorName} combines broad internal medicine
                training with focused clinical experience in diabetes and
                lifestyle disorders. Whether a family visits for an acute
                seasonal infection or ongoing HbA1c and blood pressure control,
                each appointment is guided by clarity, patience, and
                evidence-based judgment.
              </p>

              <div className="mt-7 rounded-[24px] bg-white p-6 border border-[#2B2F2A]/8 shadow-[0_6px_22px_rgba(43,47,42,0.04)]">
                <h3 className="font-heading text-base font-semibold text-[#2B2F2A]">
                  Qualifications &amp; Training
                </h3>
                <ul className="mt-3.5 space-y-2.5">
                  {CREDENTIALS.map((cred) => (
                    <li
                      key={cred}
                      className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[#2B2F2A]/85"
                    >
                      <Check
                        className="w-4 h-4 text-[#5B6B54] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{cred}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="bg-[#E9DFD2]">
        <WaveDivider
          topColor="#F8F5EF"
          bottomColor="#E9DFD2"
          accentColor="#8A9A82"
        />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <Reveal>
            <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-[#2B2F2A] text-center">
              How We Approach Your Consultation
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {CARE_PRINCIPLES.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.06}>
                <div className="h-full rounded-[24px] bg-white p-7 border border-[#2B2F2A]/8 shadow-[0_8px_26px_rgba(43,47,42,0.05)]">
                  <p className="font-heading text-xs font-semibold text-[#5B6B54] tabular-nums">
                    {item.number}
                  </p>
                  <h3 className="mt-2.5 font-heading text-lg font-semibold text-[#2B2F2A]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#2B2F2A]/80">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <WaveDivider
          topColor="#E9DFD2"
          bottomColor="#F8F5EF"
          accentColor="#8A9A82"
        />
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6">
              <ClinicImage
                alt={`Consultation space at ${CLINIC_CONFIG.clinicName}`}
                className="w-full h-72 lg:h-full"
              />
            </div>

            <div className="lg:col-span-6 rounded-[24px] bg-white p-8 border border-[#2B2F2A]/8 shadow-[0_8px_28px_rgba(43,47,42,0.05)] flex flex-col justify-center">
              <h2 className="font-heading text-2xl font-semibold text-[#2B2F2A]">
                Clinic Location &amp; Sessions
              </h2>
              <div className="mt-5 space-y-4 text-[15px] text-[#2B2F2A]/85">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-5 h-5 text-[#5B6B54] shrink-0 mt-0.5"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <p className="leading-relaxed">{CLINIC_CONFIG.address}</p>
                </div>
                <div className="flex items-start gap-3 pt-2 border-t border-[#2B2F2A]/8">
                  <Clock
                    className="w-5 h-5 text-[#5B6B54] shrink-0 mt-0.5"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <p>{CLINIC_CONFIG.timings.morning}</p>
                    <p>{CLINIC_CONFIG.timings.evening}</p>
                    <p className="text-xs text-[#2B2F2A]/75 pt-1">
                      {CLINIC_CONFIG.timings.note}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-14">
          <Reveal>
            <CtaStrip />
          </Reveal>
        </div>
      </section>
    </>
  );
}
