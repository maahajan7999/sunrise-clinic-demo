import { CLINIC_CONFIG, DEMO_REVIEWS_LIST } from "../config";
import { PageMeta } from "../components/PageMeta";
import { Reveal } from "../components/Reveal";
import { ReviewCard } from "../components/ReviewCard";
import { CtaStrip } from "../components/CtaStrip";
import { WaveDivider } from "../components/WaveDivider";

// Replace with real Google reviews, with permission, before launch
export function ReviewsPage() {
  return (
    <>
      <PageMeta
        title="Patient Reviews — Sunrise Family Clinic (Demo)"
        description="Read sample patient feedback for Sunrise Family Clinic and Dr. Rohan Verma in Green Valley, Sample City."
      />

      <section className="bg-gradient-to-br from-[#F8F5EF] via-[#F2ECE2] to-[#E9DFD2]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-12 pb-8 sm:pt-16 sm:pb-10">
          {CLINIC_CONFIG.DEMO_REVIEWS && (
            <p className="text-xs font-semibold text-[#5B6B54]">
              Sample reviews (demo)
            </p>
          )}
          <h1 className="mt-2 font-heading text-3xl sm:text-4xl font-semibold text-[#2B2F2A] text-balance max-w-3xl">
            Patient Experiences
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#2B2F2A]/80 max-w-2xl leading-relaxed">
            Clear communication, accurate diagnosis, and respectful waiting-room
            management are central to how we care for every patient.
          </p>
        </div>
        <WaveDivider bottomColor="#F8F5EF" accentColor="#8A9A82" />
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        {CLINIC_CONFIG.DEMO_REVIEWS ? (
          <>
            <div className="mb-8 flex items-center justify-between border-b border-[#2B2F2A]/10 pb-4">
              <p className="text-sm text-[#2B2F2A]/80">
                Showing {DEMO_REVIEWS_LIST.length} sample entries for preview
                purposes.
              </p>
              <span className="text-xs font-semibold text-[#5B6B54]">
                Sample reviews (demo)
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {DEMO_REVIEWS_LIST.map((review, index) => (
                <Reveal key={review.id} delay={index * 0.06}>
                  <ReviewCard review={review} />
                </Reveal>
              ))}
            </div>
          </>
        ) : (
          <div className="rounded-[24px] bg-white p-10 text-center border border-[#2B2F2A]/8">
            <h2 className="font-heading text-xl font-semibold text-[#2B2F2A]">
              Patient reviews coming soon
            </h2>
            <p className="mt-2 text-sm text-[#2B2F2A]/80">
              Verified Google reviews will be published here with patient
              permission.
            </p>
          </div>
        )}

        <div className="mt-16">
          <Reveal>
            <CtaStrip />
          </Reveal>
        </div>
      </section>
    </>
  );
}
