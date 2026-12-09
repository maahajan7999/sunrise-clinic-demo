import {
  Activity,
  Baby,
  Bone,
  Droplets,
  HeartPulse,
  ShieldPlus,
  Sparkles,
  Thermometer,
  Wind,
} from "lucide-react";
import type { ServiceItem } from "../config";
import { SpotlightCard } from "./SpotlightCard";

const ICON_MAP: Record<string, typeof Activity> = {
  "fever-viral": Thermometer,
  diabetes: Droplets,
  "high-blood-pressure": HeartPulse,
  "thyroid-disorders": Activity,
  "asthma-allergy": Wind,
  "skin-disorders": Sparkles,
  "joint-pain-arthritis": Bone,
  "child-health-anemia": Baby,
  "cough-cold-general": ShieldPlus,
};

interface ServiceCardProps {
  service: ServiceItem;
  showDetails?: boolean;
  centered?: boolean;
}

export function ServiceCard({
  service,
  showDetails = false,
  centered = true,
}: ServiceCardProps) {
  const Icon = ICON_MAP[service.id] ?? ShieldPlus;

  return (
    <SpotlightCard className="rounded-[24px] h-full">
      <article
        className={`h-full flex flex-col justify-between rounded-[24px] bg-white p-7 border border-[#2B2F2A]/8 shadow-[0_8px_28px_rgba(43,47,42,0.05)] transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(43,47,42,0.08)] motion-reduce:hover:translate-y-0 motion-reduce:transition-none ${
          centered ? "text-center items-center" : "text-left"
        }`}
      >
        <div className={centered ? "flex flex-col items-center" : ""}>
          <div className="mb-4 text-[#5B6B54]">
            <Icon className="w-8 h-8" strokeWidth={1.3} aria-hidden="true" />
          </div>

          <h3 className="font-heading text-lg font-semibold text-[#2B2F2A] leading-snug">
            {service.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#2B2F2A]/80">
            {service.summary}
          </p>
          {showDetails && (
            <p className="mt-3.5 pt-3.5 border-t border-[#2B2F2A]/8 text-sm leading-relaxed text-[#2B2F2A]/80">
              {service.details}
            </p>
          )}
        </div>
      </article>
    </SpotlightCard>
  );
}
