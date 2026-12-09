import { useState } from "react";
import { SERVICES_LIST } from "../config";
import { PageMeta } from "../components/PageMeta";
import { Reveal } from "../components/Reveal";
import { ServiceCard } from "../components/ServiceCard";
import { CtaStrip } from "../components/CtaStrip";
import { WaveDivider } from "../components/WaveDivider";

type ServiceFilter = "all" | "chronic" | "general";

const CHRONIC_IDS = new Set([
  "diabetes",
  "high-blood-pressure",
  "thyroid-disorders",
  "asthma-allergy",
  "joint-pain-arthritis",
]);

export function ServicesPage() {
  const [filter, setFilter] = useState<ServiceFilter>("all");

  const filteredServices = SERVICES_LIST.filter((service) => {
    if (filter === "chronic") return CHRONIC_IDS.has(service.id);
    if (filter === "general") return !CHRONIC_IDS.has(service.id);
    return true;
  });

  return (
    <>
      <PageMeta
        title="Medical Services — Sunrise Family Clinic | Dr. Rohan Verma (Demo)"
        description="Explore all 9 family physician and diabetology services at Sunrise Family Clinic (demo) in Green Valley, Sample City: fever, diabetes, high blood pressure, thyroid, asthma, skin, joint pain, child health, and general care."
      />

      <section className="bg-gradient-to-br from-[#F8F5EF] via-[#F2ECE2] to-[#E9DFD2]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-12 pb-8 sm:pt-16 sm:pb-10">
          <p className="text-sm font-semibold text-[#5B6B54]">
            Clinical Services
          </p>
          <h1 className="mt-2 font-heading text-3xl sm:text-4xl font-semibold text-[#2B2F2A] text-balance max-w-3xl">
            Family medicine, fever care, and diabetes management.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#2B2F2A]/80 max-w-2xl leading-relaxed">
            From seasonal infections to structured diabetes and blood pressure
            control, every consultation is guided by your symptoms and medical
            history.
          </p>

          <div
            role="group"
            aria-label="Filter medical services"
            className="mt-8 inline-flex flex-wrap items-center gap-1.5 rounded-full bg-white/90 p-1.5 border border-[#2B2F2A]/10 shadow-sm"
          >
            <button
              type="button"
              aria-pressed={filter === "all"}
              onClick={() => setFilter("all")}
              className={`px-5 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors motion-reduce:transition-none min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B6B54] ${
                filter === "all"
                  ? "bg-[#5B6B54] text-white"
                  : "text-[#2B2F2A]/80 hover:text-[#2B2F2A] hover:bg-[#E9DFD2]/50"
              }`}
            >
              All Services ({SERVICES_LIST.length})
            </button>
            <button
              type="button"
              aria-pressed={filter === "chronic"}
              onClick={() => setFilter("chronic")}
              className={`px-5 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors motion-reduce:transition-none min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B6B54] ${
                filter === "chronic"
                  ? "bg-[#5B6B54] text-white"
                  : "text-[#2B2F2A]/80 hover:text-[#2B2F2A] hover:bg-[#E9DFD2]/50"
              }`}
            >
              Diabetes &amp; Chronic Care
            </button>
            <button
              type="button"
              aria-pressed={filter === "general"}
              onClick={() => setFilter("general")}
              className={`px-5 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors motion-reduce:transition-none min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B6B54] ${
                filter === "general"
                  ? "bg-[#5B6B54] text-white"
                  : "text-[#2B2F2A]/80 hover:text-[#2B2F2A] hover:bg-[#E9DFD2]/50"
              }`}
            >
              Fever &amp; General Health
            </button>
          </div>
        </div>
        <WaveDivider bottomColor="#F8F5EF" accentColor="#8A9A82" />
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service, index) => (
            <Reveal key={service.id} delay={index * 0.06}>
              <ServiceCard service={service} showDetails centered={false} />
            </Reveal>
          ))}
        </div>

        <div className="mt-16">
          <Reveal>
            <CtaStrip
              title="Not sure which consultation you need?"
              subtitle="Share your symptoms on WhatsApp or call us and our clinic desk will guide you to the right appointment slot."
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
