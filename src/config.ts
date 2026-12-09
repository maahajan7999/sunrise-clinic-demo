export interface ServiceItem {
  id: string;
  title: string;
  summary: string;
  details: string;
  featured?: boolean;
}

export interface ReviewItem {
  id: string;
  author: string;
  context: string;
  rating: number;
  text: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const CLINIC_CONFIG = {
  clinicName: "Sunrise Family Clinic",
  doctorName: "Dr. Rohan Verma",
  doctorCredentials: "MBBS, MD Medicine, Diploma in Diabetes",
  doctorRole: "Family Physician & Diabetologist",
  address:
    "12, Demo Street, Green Valley, Sample City, Sample State 000000",
  shortLocation: "Green Valley, Sample City",
  phoneDisplay: "00000 00000",
  phoneHref: "tel:+910000000000",
  // Replace with your active WhatsApp link (e.g. https://wa.me/910000000000 or https://wa.link/...)
  WHATSAPP_URL: "https://wa.link/REPLACE_ME",
  timings: {
    morning: "TIMINGS_PLACEHOLDER – 2:00 PM (Morning Session)",
    evening: "6:00 PM – TIMINGS_PLACEHOLDER (Evening Session)",
    summary: "Morning till 2:00 PM · Evening from 6:00 PM",
    note: "TIMINGS_PLACEHOLDER: Exact morning opening and evening closing hours to be confirmed.",
  },
  // Set to a Google Maps embed URL when live; empty string shows the Demo map placeholder
  googleMapsEmbedUrl: "",
  googleMapsLinkUrl: "https://www.google.com/maps",
  // Google Apps Script / Google Sheets endpoint URL
  FORM_ENDPOINT:
    "https://script.google.com/macros/s/AKfycbwZrd8YlRZ2okwxj3ZFB-3vFH1vGT_ejH3VECFIMDAD4nMK3GtbvdmfZEyU_8sLbxNheA/exec",
  DEMO_REVIEWS: true,
  clinicInteriorImage:
    "/src/assets/images/clinic_consultation_interior_1796796170141.jpg",
} as const;

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: "fever-viral",
    title: "Fever & viral infections",
    summary:
      "Thorough clinical evaluation for acute fevers, seasonal flu, dengue, typhoid, and prolonged viral recovery.",
    details:
      "Focused diagnostic workups to distinguish viral from bacterial causes early, avoiding unnecessary antibiotics while ensuring safe symptom relief and hydration guidance.",
    featured: true,
  },
  {
    id: "diabetes",
    title: "Diabetes",
    summary:
      "Structured Type 1, Type 2, and gestational diabetes management led by a diploma-trained diabetologist.",
    details:
      "Individualized HbA1c targets, practical diet guidance, medication titration, and regular screening for blood sugar fluctuations, nerve health, and kidney protection.",
    featured: true,
  },
  {
    id: "high-blood-pressure",
    title: "High blood pressure",
    summary:
      "Accurate blood pressure monitoring, risk assessment, and sustainable long-term hypertension control.",
    details:
      "Step-by-step control plans combining lifestyle modifications, salt awareness, and evidence-based antihypertensive regimens tailored to protect heart and kidney health.",
    featured: true,
  },
  {
    id: "thyroid-disorders",
    title: "Thyroid disorders",
    summary:
      "Diagnosis and ongoing management for hypothyroidism, hyperthyroidism, and thyroid hormone imbalances.",
    details:
      "Clear interpretation of TSH, T3, and T4 levels with measured dose adjustments, fatigue evaluation, and regular follow-up schedules.",
    featured: true,
  },
  {
    id: "asthma-allergy",
    title: "Asthma & allergy",
    summary:
      "Breathing care for recurrent wheezing, allergic rhinitis, dust sensitivity, and seasonal flare-ups.",
    details:
      "Inhaler technique education, trigger identification, and preventive action plans so patients breathe comfortably year-round.",
    featured: true,
  },
  {
    id: "skin-disorders",
    title: "Skin disorders",
    summary:
      "Primary medical care for rashes, fungal infections, eczema, urticaria, and recurring skin allergies.",
    details:
      "Targeted topical and oral treatment plans aimed at clearing active flare-ups and preventing repeat skin irritation.",
  },
  {
    id: "joint-pain-arthritis",
    title: "Joint pain & arthritis",
    summary:
      "Evaluation and management of knee pain, stiffness, gout, osteoarthritis, and inflammatory joint symptoms.",
    details:
      "Careful review of pain patterns, mobility goals, uric acid or inflammatory markers, and safe pain-management options.",
  },
  {
    id: "child-health-anemia",
    title: "Child health & anemia",
    summary:
      "General family care for childhood fevers, nutrition concerns, low hemoglobin, and iron deficiency.",
    details:
      "Gentle pediatric consultations alongside structured anemia testing, dietary iron counseling, and recovery tracking.",
  },
  {
    id: "cough-cold-general",
    title: "Cough/cold & general health",
    summary:
      "Everyday adult and senior care for persistent coughs, throat infections, weakness, and preventive checkups.",
    details:
      "Dependable first-point medical advice for acute respiratory symptoms, digestive discomfort, fatigue, and routine health monitoring.",
    featured: true,
  },
];

// Replace with real Google reviews, with permission, before launch
export const DEMO_REVIEWS_LIST: ReviewItem[] = [
  {
    id: "rev-1",
    author: "Patient A",
    context: "Diabetes follow-up",
    rating: 5,
    text: "Dr. Rohan Verma explained my HbA1c report in plain language and adjusted my routine without overwhelming me. My sugar levels have been much steadier over the last three months.",
  },
  {
    id: "rev-2",
    author: "Patient B",
    context: "Viral fever consultation",
    rating: 5,
    text: "Very calm clinic environment and minimal waiting time. He listened carefully to every symptom and avoided prescribing unnecessary medicines.",
  },
  {
    id: "rev-3",
    author: "Patient C",
    context: "Blood pressure & thyroid care",
    rating: 5,
    text: "I appreciate how clearly he explains why each test or tablet is needed. Easy to reach in Green Valley, and the evening session timing works well after office hours.",
  },
  {
    id: "rev-4",
    author: "Patient D",
    context: "Asthma & seasonal allergy",
    rating: 5,
    text: "He took the time to demonstrate the proper inhaler technique, which made a noticeable difference to my night-time breathing within two weeks.",
  },
  {
    id: "rev-5",
    author: "Patient E",
    context: "Family consultation",
    rating: 5,
    text: "We consult Dr. Verma for both my parents and my children. The clinic is clean, well-organized, and appointments stay on schedule.",
  },
  {
    id: "rev-6",
    author: "Patient F",
    context: "Joint pain & fatigue",
    rating: 5,
    text: "Thoughtful diagnosis and practical advice on nutrition and anemia recovery. You never feel rushed during the consultation.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    question: "How can I book an appointment at Sunrise Family Clinic?",
    answer:
      "You can book an appointment in three ways: send a message via WhatsApp, call the clinic directly at 00000 00000, or submit a preferred date and session through our Contact & Book page.",
  },
  {
    id: "faq-2",
    question: "What are the clinic timings for morning and evening consultations?",
    answer:
      "The clinic runs two daily consultation blocks: a morning session until 2:00 PM and an evening session starting from 6:00 PM (TIMINGS_PLACEHOLDER for exact start and end hours). Please call or message on WhatsApp before visiting to confirm slot availability.",
  },
  {
    id: "faq-3",
    question: "Where is Sunrise Family Clinic located?",
    answer:
      "The clinic is located at 12, Demo Street, Green Valley, Sample City, Sample State 000000.",
  },
  {
    id: "faq-4",
    question: "What should I bring to a diabetes or chronic care consultation?",
    answer:
      "Please bring your recent blood test reports (such as fasting/post-meal sugar, HbA1c, thyroid profile, or lipid panel), a list or photos of your current medicines, and any home blood pressure or glucometer readings.",
  },
  {
    id: "faq-5",
    question: "Does Dr. Rohan Verma see both acute illnesses and long-term conditions?",
    answer:
      "Yes. With MD Medicine and Diploma in Diabetes training, Dr. Rohan Verma treats everyday concerns like fever, cough, skin issues, and child health alongside long-term management of diabetes, hypertension, thyroid disorders, and asthma.",
  },
];
