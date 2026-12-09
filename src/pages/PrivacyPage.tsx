import { Link } from "react-router-dom";
import { CLINIC_CONFIG } from "../config";
import { PageMeta } from "../components/PageMeta";
import { WaveDivider } from "../components/WaveDivider";

export function PrivacyPage() {
  return (
    <>
      <PageMeta
        title="Privacy Notice — Sunrise Family Clinic (Demo)"
        description="Privacy policy and information handling notice for Sunrise Family Clinic website visitors and appointment inquiries."
      />

      <section className="bg-gradient-to-br from-[#F8F5EF] via-[#F2ECE2] to-[#E9DFD2]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pt-12 pb-8 sm:pt-16 sm:pb-10">
          <p className="text-sm font-semibold text-[#5B6B54]">
            Clinic Website Information
          </p>
          <h1 className="mt-2 font-heading text-3xl sm:text-4xl font-semibold text-[#2B2F2A]">
            Privacy Notice
          </h1>
          <p className="mt-3 text-base text-[#2B2F2A]/80">
            How {CLINIC_CONFIG.clinicName} handles appointment inquiry details
            submitted through this website.
          </p>
        </div>
        <WaveDivider bottomColor="#F8F5EF" accentColor="#8A9A82" />
      </section>

      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
        <div className="rounded-[24px] bg-white p-6 sm:p-8 border border-[#2B2F2A]/8 shadow-[0_8px_28px_rgba(43,47,42,0.05)] space-y-6 text-[15px] leading-relaxed text-[#2B2F2A]/85">
          <div>
            <h2 className="font-heading text-lg font-semibold text-[#2B2F2A]">
              1. Information you share
            </h2>
            <p className="mt-2">
              When you use the online booking form, we collect your name, phone
              number, preferred consultation date, preferred session
              (morning/evening), and brief health concern solely to coordinate
              and confirm your clinic visit.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-lg font-semibold text-[#2B2F2A]">
              2. No medical advice online
            </h2>
            <p className="mt-2">
              Content on this website is provided for general informational
              purposes only and is not a substitute for an in-person clinical
              evaluation. Do not share sensitive diagnostic reports or emergency
              requests through web forms—in an emergency, contact your nearest
              hospital immediately.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-lg font-semibold text-[#2B2F2A]">
              3. Third-party services
            </h2>
            <p className="mt-2">
              If you choose to message via WhatsApp or open Google Maps for
              directions, those interactions are governed by the respective
              privacy policies of WhatsApp and Google.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-lg font-semibold text-[#2B2F2A]">
              4. Contact for updates or removal
            </h2>
            <p className="mt-2">
              To update or remove an appointment request submitted through this
              site, please call the clinic desk at{" "}
              <a
                href={CLINIC_CONFIG.phoneHref}
                className="font-semibold text-[#5B6B54] hover:underline tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B6B54]"
              >
                {CLINIC_CONFIG.phoneDisplay}
              </a>{" "}
              or visit us at {CLINIC_CONFIG.address}.
            </p>
          </div>
        </div>

        <div>
          <Link
            to="/"
            className="inline-flex items-center min-h-[44px] text-sm font-semibold text-[#5B6B54] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B6B54]"
          >
            Return to Home
          </Link>
        </div>
      </section>
    </>
  );
}
