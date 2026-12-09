import { CLINIC_CONFIG, FAQ_ITEMS, SERVICES_LIST } from "../config.ts";

export const CLINIC_KNOWLEDGE = [
  `Clinic: ${CLINIC_CONFIG.clinicName}`,
  `Doctor: ${CLINIC_CONFIG.doctorName} (${CLINIC_CONFIG.doctorCredentials}), ${CLINIC_CONFIG.doctorRole}`,
  `Address: ${CLINIC_CONFIG.address}`,
  `Phone: ${CLINIC_CONFIG.phoneDisplay}`,
  `Timings: ${CLINIC_CONFIG.timings.morning}; ${CLINIC_CONFIG.timings.evening}. Note: ${CLINIC_CONFIG.timings.note}`,
  `How to book: Book on WhatsApp, call ${CLINIC_CONFIG.phoneDisplay}, or use the online booking form on the Contact page (/contact).`,
  `Services offered: ${SERVICES_LIST.map((s) => `${s.title} (${s.summary})`).join(" | ")}`,
  `FAQs: ${FAQ_ITEMS.map((f) => `Q: ${f.question} A: ${f.answer}`).join(" | ")}`,
].join("\n");

export interface LocalReplyResult {
  reply: string;
  offerBooking: boolean;
}

const EMERGENCY_KEYWORDS = [
  "chest pain",
  "heart attack",
  "can't breathe",
  "cannot breathe",
  "breathing trouble",
  "difficulty breathing",
  "shortness of breath",
  "severe bleeding",
  "heavy bleeding",
  "unconscious",
  "passed out",
  "fainted",
  "seizure",
  "stroke",
  "suicide",
  "emergency",
];

const SYMPTOM_OR_MEDICAL_KEYWORDS = [
  "symptom",
  "medicine",
  "medication",
  "tablet",
  "pill",
  "dose",
  "dosage",
  "mg",
  "prescribe",
  "diagnosis",
  "diagnose",
  "report",
  "hba1c",
  "tsh",
  "sugar level",
  "bp reading",
  "pain",
  "ache",
  "headache",
  "stomach",
  "vomit",
  "diarrhea",
  "rash",
  "itching",
  "dawai",
  "dawa",
  "bukhar",
  "dard",
  "goli",
];

const SERVICE_LISTING_PHRASES = [
  "service",
  "services",
  "what do you treat",
  "conditions",
  "specialize",
  "offer",
  "facilities",
];

export function hasBookingIntent(text: string): boolean {
  const lower = text.toLowerCase();
  return /\b(book|booking|appointment|slot|schedule|visit|consult|whatsapp|form)\b/.test(
    lower
  );
}

/**
 * Deterministic keyword fallback built exclusively from CLINIC_CONFIG, SERVICES_LIST, and FAQ_ITEMS.
 */
export function localFaqReply(userMessage: string): LocalReplyResult {
  const lower = userMessage.toLowerCase().trim();

  if (EMERGENCY_KEYWORDS.some((kw) => lower.includes(kw))) {
    return {
      reply:
        "If this is a medical emergency, please call local emergency services or go to the nearest hospital immediately.",
      offerBooking: false,
    };
  }

  const askingAboutServices = SERVICE_LISTING_PHRASES.some((p) =>
    lower.includes(p)
  );

  if (
    !askingAboutServices &&
    SYMPTOM_OR_MEDICAL_KEYWORDS.some((kw) => lower.includes(kw))
  ) {
    return {
      reply: "I can't give medical advice. Please consult the doctor.",
      offerBooking: true,
    };
  }

  if (hasBookingIntent(lower)) {
    return {
      reply: `You can book an appointment on WhatsApp, by calling ${CLINIC_CONFIG.phoneDisplay}, or via our online booking form.`,
      offerBooking: true,
    };
  }

  if (
    /\b(time|timing|timings|hour|hours|open|close|morning|evening|session|when|kab)\b/.test(
      lower
    )
  ) {
    return {
      reply: `${CLINIC_CONFIG.timings.morning} and ${CLINIC_CONFIG.timings.evening}. Please call ${CLINIC_CONFIG.phoneDisplay} or message on WhatsApp to confirm exact hours.`,
      offerBooking: true,
    };
  }

  if (
    /\b(location|address|where|map|direction|directions|reach|kahan|city|street)\b/.test(
      lower
    )
  ) {
    return {
      reply: `${CLINIC_CONFIG.clinicName} is at ${CLINIC_CONFIG.address}.`,
      offerBooking: false,
    };
  }

  if (
    /\b(bring|carry|document|documents|prepare|test|reports)\b/.test(lower)
  ) {
    return {
      reply:
        FAQ_ITEMS.find((f) => f.id === "faq-4")?.answer ??
        "Please bring recent lab reports, current medicine lists, and any home BP or sugar readings.",
      offerBooking: false,
    };
  }

  if (
    askingAboutServices ||
    SERVICES_LIST.some((s) =>
      s.title
        .toLowerCase()
        .split(/[\s/&]+/)
        .some((word) => word.length > 3 && lower.includes(word))
    )
  ) {
    const matched = SERVICES_LIST.find((s) =>
      s.title
        .toLowerCase()
        .split(/[\s/&]+/)
        .some((word) => word.length > 3 && lower.includes(word))
    );

    if (matched && !askingAboutServices) {
      return {
        reply: `${matched.title}: ${matched.summary} You can book a visit with ${CLINIC_CONFIG.doctorName} below.`,
        offerBooking: true,
      };
    }

    const titles = SERVICES_LIST.map((s) => s.title).join(", ");
    return {
      reply: `${CLINIC_CONFIG.doctorName} provides care for: ${titles}.`,
      offerBooking: true,
    };
  }

  if (/\b(doctor|rohan|verma|qualification|degree|about)\b/.test(lower)) {
    return {
      reply: `${CLINIC_CONFIG.doctorName} (${CLINIC_CONFIG.doctorCredentials}) is a ${CLINIC_CONFIG.doctorRole} at ${CLINIC_CONFIG.clinicName}.`,
      offerBooking: true,
    };
  }

  if (/\b(phone|number|call|contact)\b/.test(lower)) {
    return {
      reply: `You can call ${CLINIC_CONFIG.clinicName} at ${CLINIC_CONFIG.phoneDisplay} or book through WhatsApp or the online form.`,
      offerBooking: true,
    };
  }

  if (/\b(hi|hello|hey|namaste)\b/.test(lower)) {
    return {
      reply: `Hello! Ask me about clinic timings, location, services, what to bring, or booking an appointment at ${CLINIC_CONFIG.clinicName}.`,
      offerBooking: false,
    };
  }

  return {
    reply: `I don't have that information. Please call ${CLINIC_CONFIG.clinicName} at ${CLINIC_CONFIG.phoneDisplay} for help.`,
    offerBooking: true,
  };
}
