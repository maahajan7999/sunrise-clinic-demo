import { ArrowLeft, Calendar } from "lucide-react";
import { PageMeta } from "../components/PageMeta";
import { ActionLink } from "../components/Button";

export function NotFoundPage() {
  return (
    <>
      <PageMeta
        title="Page Not Found — Sunrise Family Clinic (Demo)"
        description="The page you requested could not be found on the Sunrise Family Clinic website."
      />

      <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center">
        <div className="rounded-[24px] bg-white p-8 sm:p-12 border border-[#2B2F2A]/8 shadow-[0_12px_36px_rgba(43,47,42,0.06)]">
          <p className="font-heading text-sm font-semibold text-[#5B6B54] tabular-nums">
            404
          </p>
          <h1 className="mt-2 font-heading text-3xl sm:text-4xl font-semibold text-[#2B2F2A]">
            Page not found
          </h1>
          <p className="mt-3 text-base text-[#2B2F2A]/80 max-w-md mx-auto leading-relaxed">
            The page you are looking for may have moved or is no longer
            available. You can return to the home page or book an appointment
            directly.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <ActionLink variant="primary" to="/" className="w-full sm:w-auto">
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Go to Home</span>
            </ActionLink>
            <ActionLink
              variant="secondary"
              to="/contact"
              className="w-full sm:w-auto"
            >
              <Calendar className="w-4 h-4 text-[#5B6B54]" aria-hidden="true" />
              <span>Contact &amp; Book</span>
            </ActionLink>
          </div>
        </div>
      </section>
    </>
  );
}
