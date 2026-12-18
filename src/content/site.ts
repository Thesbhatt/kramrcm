// Single source of truth for site copy. Edit content here, not in components.
// Items marked TODO(client) need confirmation — see docs/client-checklist.md.

import type { IconName } from "@/components/ui/primitives";

// Live domain (kramhealthcare.com still serves the old WordPress site). Used for metadataBase, sitemap, robots.
export const siteUrl = "https://www.kramrcm.com";

// Google Ads account and conversion action, from Google's email to the client (Dec 2026).
export const googleAds = {
  id: "AW-866781427",
  leadConversion: "AW-866781427/lp_3CLnPjs8dEPORqJ0D", // "Submit lead form (1)"
};

export const company = {
  name: "Kram RCM",
  tagline: "Accuracy you can count on",
  copyrightYear: 2026, // static: Cache Components disallows new Date() in prerendered pages
  phoneDisplay: "(645) 465-0111",
  phoneHref: "tel:+16454650111",
  email: "info@kramrcm.com", // client, Nov 12 2026
  // Business address supplied by the client (Nov 9 2026)
  addressLines: ["7901 4th St N, Ste 300", "St. Petersburg, FL 33702"],
  address: "7901 4th St N, Ste 300, St. Petersburg, FL 33702" as string | null,
  addressMapHref: "https://www.google.com/maps/search/?api=1&query=7901+4th+St+N+Ste+300+St.+Petersburg+FL+33702",
  hours: null as string | null, // TODO(client): live site lists no hours; add once confirmed
  social: {
    linkedin: "https://www.linkedin.com/company/kram-healthcare",
    facebook: "https://www.facebook.com/people/Kram-Healthcare/61584755162350/",
    instagram: "https://www.instagram.com/p/DUDlsz2kbOz/", // link used on the live site
  },
};

// Existing URLs match the live site (keeps links and search rankings working); /cost-calculator is new.
export const nav: { label: string; href: string; icon: IconName }[] = [
  { label: "Home", href: "/", icon: "home" },
  { label: "About Us", href: "/about-us", icon: "user" },
  { label: "Services", href: "/services", icon: "briefcase" },
  { label: "Specialties", href: "/specialties", icon: "stethoscope" },
  { label: "Calculator", href: "/cost-calculator", icon: "calculator" }, // short on purpose: keeps the header row uncluttered
  { label: "Contact Us", href: "/contact-us", icon: "chat" },
];

export const cta = {
  primary: "Book a free practice review",
  header: "Get in touch",
  href: "/contact-us",
};

export const hero = {
  // Client's alternate headline (Nov 12 2026), one sentence per line, no trailing periods (client, Nov 15 2026). The word equal to `titleHighlight` gets the
  // orange marker (trailing punctuation stays outside it). Their first option was "Get credentialed faster and get paid on the first pass."
  titleLines: ["Get Credentialed Faster", "Submit Cleaner Claims", "Accelerate Payments"],
  titleHighlight: "Payments",
  // TODO(client): approve. Replaces the live site's sentence ("KRAM Healthcare simplifies your practice management,
  // with accurate billing, faster credentialing, and compliant revenue cycle solutions built for modern healthcare providers.")
  // TODO(client): confirm before launch
  body: "Provider enrollment, medical billing and multi-state licensing for US practices, run by one accountable team that shows you every status, every week.",
  primaryCta: "Book a free practice review",
  // TODO(client): replace the stock photos with the practice's own photography (src/assets/photos/CREDITS.md).
  // `id` maps to an image in `home/hero.tsx`; `focus` is the object-position crop (keeps the people in frame).
  // Order matters: the first slide is the one painted before JS loads.
  slides: [
    { id: "tablet", alt: "Two doctors in white coats reviewing information together on a tablet", focus: "62% 40%" },
    { id: "team", alt: "A team of healthcare colleagues gathered around a laptop in a bright office", focus: "55% 40%" },
    { id: "phone", alt: "A doctor in a white coat on the phone while working at her laptop", focus: "45% 40%" },
    { id: "huddle", alt: "Colleagues collaborating around a table with laptops and notebooks", focus: "70% 45%" },
    { id: "desk", alt: "Two colleagues talking at a desk, with a dashboard open on a laptop between them", focus: "65% 40%" },
  ] as { id: "tablet" | "team" | "phone" | "huddle" | "desk"; alt: string; focus: string }[],
  // Floating status chips over the hero photo (from the main-branch hero). Each flips from `from` to `to` on every slide. Generic
  // process states, not client claims. Two chips show at once: slide n uses chips[n % 4] and chips[(n + 2) % 4].
  chips: [
    { label: "Provider enrollment", from: "In review", to: "Approved" },
    { label: "Claim", from: "Submitted", to: "Paid" },
    { label: "State license", from: "Renewal filed", to: "Renewed" },
    { label: "Weekly status report", from: "Preparing", to: "Sent to you" },
  ],
  carousel: {
    label: "Photos of healthcare teams at work",
    slide: "Photo",
    of: "of",
  },
  // Hero pipeline under the button: generic stages of the work, lit one after another on load. Not client claims.
  pipeline: ["Enrolled", "Credentialed", "Billed", "Paid"],
  // Shown as one muted line under the button: each item is a sentence.
  reassurance: ["Free practice review.", "Written quote.", "No commitment until you sign."],
};

// Hero visual: a SAMPLE practice, not a client. Generic labels only; never add real names, payers, amounts or counts.
// `end: "done"` rows move on to the final pill; `end: "review"` rows stop at In review. See globals.css (.board-row).
export const statusBoard = {
  title: "Practice status board",
  sample: "Sample practice, illustrative",
  columns: { item: "Provider or claim batch", progress: ["Submitted", "In review", "Approved or paid"], status: "Status" },
  stages: { submitted: "Submitted", review: "In review" },
  summary: { done: "Approved or paid", review: "In review", replay: "Replay" },
  rows: [
    { name: "Provider A", detail: "Medicare enrollment", end: "done", final: "Approved" },
    { name: "Provider B", detail: "Commercial payer enrollment", end: "review", final: "Approved" },
    { name: "Claim batch", detail: "Primary care", end: "done", final: "Paid" },
    { name: "Claim batch", detail: "Behavioral health", end: "review", final: "Paid" },
    { name: "Provider C", detail: "CAQH re-attestation", end: "done", final: "Approved" },
  ] as { name: string; detail: string; end: "done" | "review"; final: "Approved" | "Paid" }[],
};

// Client, Nov 16 2026: keep only the years figure; the other numbers were replaced by plain, verifiable
// trust points (no volume or success-rate claims). Wording follows the client's "top recommendation" card.
export const stats: {
  lead: { value: number; suffix: string; label: string };
  points: { icon: IconName; title: string; subtitle: string; body: string }[];
} = {
  lead: { value: 10, suffix: "+", label: "Years of Combined Industry Experience" },
  points: [
    { icon: "receipt", title: "End-to-End", subtitle: "Healthcare RCM Support", body: "From provider enrollment to billing operations" },
    { icon: "user", title: "Dedicated", subtitle: "Professional Support", body: "People focused on your operational needs" },
    { icon: "briefcase", title: "Flexible", subtitle: "Engagement Solutions", body: "Support aligned with your workflow" },
    { icon: "shield", title: "Quality-Focused", subtitle: "Operational Approach", body: "Structured processes and quality reviews" },
  ],
};

// Item names follow the live site's service lists: short labels only, no per-item explanations.
// Title Case per the client's wording table (Nov 12 2026); keep new items in Title Case too.

export const services: {
  id: "credentialing" | "billing" | "licensing";
  eyebrow: string;
  title: string;
  body: string;
  items: string[];
}[] = [
  {
    id: "credentialing",
    eyebrow: "Front of the cycle",
    title: "Provider Enrollment & Credentialing",
    body: "Get every provider in network and keep them there, with one team tracking every payer and deadline.",
    items: [
      "Commercial & Government Payer Enrollment",
      "CAQH Registration & Maintenance",
      "NPI Registration (Type 1 & Type 2)",
      "Medicare & Medicaid Enrollment",
      "Group & Facility Enrollment",
      "Revalidations & Demographic Updates",
      "Provider Onboarding Support",
    ],
  },
  {
    id: "billing",
    eyebrow: "Across the claim cycle",
    title: "Medical Billing & Revenue Cycle Management",
    // TODO(client): confirm before launch
    body: "Clean claims out the door, denials worked fast, and payments posted and reconciled every day.",
    items: [
      "Insurance Verification & Eligibility Checks",
      "Prior Authorization Management",
      "Claim Submission & Follow-Up",
      "Denial Management & Appeals",
      "Accounts Receivable (A/R) Management",
      "Payment Posting & Reconciliation",
      "Patient Statements & Billing Support",
      "DME Billing",
    ],
  },
  {
    id: "licensing",
    eyebrow: "Around the cycle",
    title: "Provider Licensing & Practice Support",
    body: "Expand into new states and telehealth, and keep the day-to-day paperwork from slowing your team down.",
    items: [
      "Multi-State & Telehealth Licensing",
      "Credentialing Database Management (CAQH, Modio, etc.)",
      "Compliance & Audit Support",
      "Ongoing Provider & Payer Maintenance",
    ],
  },
];

export const process = [
  { title: "Free practice review", body: "A free consultation. We look at your payers, providers and open A/R and tell you where revenue is stuck.", time: "Day 1" },
  // TODO(client): confirm before launch
  { title: "Onboarding & BAA", body: "We sign a Business Associate Agreement, collect documents once, and set up secure access.", time: "Week 1" },
  { title: "We file and follow up", body: "Applications, claims and appeals go out. We chase every payer until each item is closed.", time: "Ongoing" },
  // TODO(client): confirm before launch
  { title: "You see every status", body: "A weekly report shows each enrollment, claim batch and denial, with the next step and owner.", time: "Every week" },
];

/* ---------------- /cost-calculator: cost-of-delay calculator ---------------- */

// Pure arithmetic on the visitor's own inputs; it makes no claim about Kram's results.
// TODO(client): confirm the default values feel typical for your clients.
export const delayCost = {
  metaTitle: "Credentialing Delay Cost Calculator",
  metaDescription: "Estimate the revenue on hold while providers wait on payer enrollment, based on your providers, monthly collections and days out of network.",
  crumb: "Cost Calculator",
  // Rendered as: {titleStart} <highlight>{titleHighlight}</highlight> {titleEnd}
  titleStart: "What an out-of-network provider",
  titleHighlight: "costs",
  titleEnd: "you",
  body: "Until a provider is credentialed with a payer, their visits with that payer's patients can't be billed. Move the sliders to see the revenue on hold.",
  inputs: {
    providers: { label: "Providers waiting on enrollment", min: 1, max: 20, step: 1, value: 2 },
    monthly: { label: "Expected monthly collections per provider", min: 10000, max: 100000, step: 5000, value: 40000 },
    days: { label: "Days out of network", min: 30, max: 180, step: 15, value: 90 },
  },
  resultLabel: "Revenue on hold",
  perDayLabel: "every day they wait",
  note: "Illustrative estimate from your inputs only. Actual impact depends on payer mix and patient volume.",
  cta: "Get a credentialing plan",
};

/* ---------------- Home: client proof ---------------- */

export type Testimonial = {
  quote: string;
  name: string;
  role: string; // e.g. "Practice Manager"
  practice: string;
  state: string; // US state, e.g. "TX"
  metric?: { value: string; label: string }; // optional before/after result, e.g. { value: "38 days", label: "to full Medicare enrollment" }
};

// TODO(client): 2–3 real quotes with full name, role, practice, state and WRITTEN permission.
// Never fill it with invented quotes.
export const testimonials: Testimonial[] = [];

export const proof = {
  // HIDDEN for now (dev and production). To enable once real quotes are in `testimonials`: set to true.
  // With `enabled: true` and `testimonials` still empty, production renders nothing and
  // `npm run dev` shows the labelled placeholders below for layout review.
  enabled: false,
  eyebrow: "Client results",
  title: "Practices that stopped chasing payers",
  previewNote: "Design preview (development only): add real, approved quotes to `testimonials` in src/content/site.ts to publish this section.",
  placeholders: [
    {
      quote: "[Client quote, two or three sentences, about a specific result: e.g. how fast providers were enrolled, or what happened to denials and A/R.]",
      name: "[Full name]", role: "[Role]", practice: "[Practice name]", state: "[ST]",
      metric: { value: "[##]", label: "[Before/after result]" },
    },
    { quote: "[Shorter client quote, one or two sentences.]", name: "[Full name]", role: "[Role]", practice: "[Practice name]", state: "[ST]" },
    { quote: "[Shorter client quote, one or two sentences.]", name: "[Full name]", role: "[Role]", practice: "[Practice name]", state: "[ST]" },
  ] satisfies Testimonial[],
};

/* ---------------- Trust: stays hidden until the client supplies real, approved data ---------------- */

export type Credential = { label: string; detail?: string };
export type CaseStudy = { practice: string; state: string; problem: string; metric: { value: string; label: string }; summary: string };
export type BillingMetric = { value: string; label: string; definition: string; asOf: string };
export type Leader = { name: string; title: string; bio: string };

// TODO(client): every list below stays empty until the client supplies real, approved data. Never invent entries.
export const trust = {
  preview: false, // true shows labelled placeholders in `npm run dev` only, never in production
  previewNote: "Design preview (development only): add real, approved data to `trust` in src/content/site.ts to publish this section.",
  // TODO(client): logos of real clients, ONLY with written permission. The "Trusted by" strip renders nothing while this is empty.
  logos: [] as { name: string; src: string; width: number; height: number }[],
  logosLabel: "Trusted by practices across the US",
  credentials: [] as Credential[], // only what is TRUE today, e.g. a real SOC 2 report or AAPC-certified staff
  credentialsLabel: "Security and credentials",
  metrics: [] as BillingMetric[],
  caseStudies: [] as CaseStudy[],
  resultsEyebrow: "Results",
  resultsTitle: "Measured, dated and defined",
  systems: [] as string[], // EHR and practice-management names the client confirms
  systemsEyebrow: "Systems",
  systemsTitle: "We work inside the systems you already use",
  leaders: [] as Leader[],
  leadersEyebrow: "Leadership",
  leadersTitle: "The people accountable for your account",
  placeholders: {
    credentials: [{ label: "[Credential]" }, { label: "[Credential]" }, { label: "[Credential]" }] as Credential[],
    metrics: [{ value: "[##%]", label: "[Net collection rate]", definition: "[How it is measured]", asOf: "[Date]" }, { value: "[## days]", label: "[Days in A/R]", definition: "[How it is measured]", asOf: "[Date]" }, { value: "[##%]", label: "[Denial rate]", definition: "[How it is measured]", asOf: "[Date]" }] as BillingMetric[],
    caseStudies: [{ practice: "[Practice type]", state: "[ST]", problem: "[The problem]", metric: { value: "[##]", label: "[Before/after result]" }, summary: "[What changed]" }] as CaseStudy[],
    systems: ["[EHR name]", "[PM system]", "[EHR name]"],
    leaders: [{ name: "[Full name]", title: "[Title]", bio: "[One-sentence background]" }] as Leader[],
  },
};

// Deadlines are public CMS / CAQH rules, not Kram claims, so this section needs no client data.
export const deadlines = {
  eyebrow: "What we track",
  titleStart: "The deadlines that quietly",
  titleHighlight: "stop payment",
  body: "Miss one and applications stall or billing privileges can lapse. We keep them on the calendar for you.",
  items: [
    { value: "120 days", title: "CAQH re-attestation", body: "Most commercial payers rely on your CAQH ProView profile. If it lapses, applications stall." },
    { value: "5 years", title: "Medicare revalidation", body: "Most providers revalidate on a set cycle. Miss it and you risk a payment hold or deactivation." },
    { value: "3 years", title: "DMEPOS revalidation", body: "DME suppliers revalidate on a shorter cycle than other Medicare providers." },
  ],
  note: "Medicare revalidation cycles per CMS.",
};

export const calculatorPromo = {
  title: "What is a delayed enrollment costing you?",
  body: "Enter your providers, collections and days out of network to see the revenue on hold.",
  cta: "Try the calculator",
};

// Home showcase of the calculator: a live mini version of /cost-calculator (inputs and defaults come from `delayCost`).
export const calculatorShowcase = {
  title: "Every day out of network has a price",
  body: "Our free cost-of-delay calculator turns your providers, collections and days waiting on a payer into the revenue on hold. Drag the sliders and watch it move.",
  points: ["Free, no sign-up", "Runs in your browser", "Takes 10 seconds"],
  cta: "Open the full calculator",
  tryLabel: "Try it right here",
  ringLabel: "days out of network",
};

export const notFound = {
  title: "We can't find that page",
  body: "The link may be old or mistyped. Head back to the homepage, or tell us what you were looking for.",
  home: "Back to the homepage",
  contact: "Contact us",
};

export const legal = [
  // Privacy Policy and Terms of Use are live (copy in src/content/legal.ts; attorney review pending, see client-checklist).
  // Items render as plain text until an href is set.
  { label: "Privacy Policy", href: "/privacy-policy" as string | null },
  { label: "Terms of Use", href: "/terms-of-use" as string | null },
  { label: "HIPAA Notice", href: null as string | null },
  { label: "Accessibility", href: null as string | null },
];

export const specialties = [
  "Family Medicine", "Internal Medicine", "Primary Care", "Cardiology", "Dermatology", "Pediatrics",
  "Orthopedics", "Neurology", "Psychiatry & Behavioral Health", "Gastroenterology", "Endocrinology", "Pulmonology",
  "Nephrology", "Rheumatology", "Oncology", "Pain Management", "Physical Therapy", "OB/GYN",
  "Urology", "ENT (Otolaryngology)", "Ophthalmology", "Podiatry", "General Surgery", "Plastic Surgery",
  "Anesthesiology", "Radiology", "Home Health", "Hospice Care", "Skilled Nursing Facilities (SNF)", "Mental Health Clinics",
  "Telehealth Providers", "Urgent Care", "Durable Medical Equipment (DME)", "Speech Therapy", "Occupational Therapy", "Chiropractic Care",
  "Dental Billing Support", "Addiction Treatment Centers", "Sleep Medicine", "Infectious Disease", "Multi-Specialty Practices", "PRTF Enrollment",
  "Pharmacy", "Retail Pharmacy", "Specialty Pharmacy", "Pharmacist Enrollment Services", "Behavioral Health & Mental Health Facilities",
  "Angioplasty", "Eye Care", "RMI",
];

/**
 * Featured specialty cards. On /specialties each card links to `#anchor`, which scrolls to the explorer, filters it to
 * `group` (a `specialtyGroups` name) and highlights the `match` tiles (exact item names; omit to show the whole group).
 */
export const featuredSpecialties: { name: string; note: string; anchor: string; group: string; match?: string[] }[] = [
  { name: "Primary & Family Care", note: "High-volume visits and fast panel growth", anchor: "specialty-primary-care", group: "Primary & urgent care", match: ["Family Medicine", "Internal Medicine", "Primary Care", "Pediatrics"] },
  { name: "Behavioral Health", note: "Telehealth, multi-state licensing, and carve-out payers", anchor: "specialty-behavioral-health", group: "Behavioral health" },
  { name: "Cardiology", note: "Prior auths for imaging and procedures", anchor: "specialty-cardiology", group: "Medical specialties", match: ["Cardiology", "Angioplasty"] },
  { name: "Home Health & Hospice", note: "Medicare enrollment and revalidations", anchor: "specialty-home-health-hospice", group: "Post-acute & equipment", match: ["Home Health", "Hospice Care"] },
  { name: "DME", note: "Supplier enrollment and documentation", anchor: "specialty-dme", group: "Post-acute & equipment", match: ["Durable Medical Equipment (DME)"] },
  { name: "Pharmacy", note: "Pharmacy and pharmacist enrollment", anchor: "specialty-pharmacy", group: "Pharmacy & dental", match: ["Pharmacy", "Retail Pharmacy", "Specialty Pharmacy", "Pharmacist Enrollment Services"] },
];

export const reasons = [
  // TODO(client): confirm before launch
  { title: "One owner for your account", body: "A named account manager who knows your providers, payers and deadlines, not a ticket queue." },
  // TODO(client): confirm before launch
  { title: "Status you can see", body: "Weekly reports on every application and claim batch. No chasing us for updates." },
  { title: "All 50 states and telehealth", body: "Multi-state licensing and payer enrollment for practices growing across state lines." },
  // TODO(client): confirm before launch
  { title: "Built around compliance", body: "Minimum-necessary access, signed BAAs and audit-ready records for every engagement." },
];

export const timelines = [
  { label: "CAQH profile set up", days: 7, max: 120 },
  { label: "Medicare (PECOS) enrollment", days: 45, max: 120 },
  { label: "Commercial payer enrollment", days: 90, max: 120 },
];
// TODO(client): confirm typical timelines before launch

// Home shows the first 4; /services and /contact-us show all.
export const faqs = [
  { q: "How long does provider credentialing take?", a: "Most commercial payers take 60 to 120 days from a complete application. Medicare usually takes 30 to 60 days. We start with the slowest payers first and send you a status report every week." },
  { q: "What's the difference between credentialing and enrollment?", a: "Credentialing verifies a provider's education, licenses, training and work history. Enrollment is the application that adds the provider to a payer's network so claims can be paid. A payer needs both before it will reimburse you, and we handle both." },
  { q: "Can you take over from our current biller?", a: "Yes. We audit your open A/R and pending applications, then run a planned handover so no claims or deadlines are dropped." },
  { q: "Which specialties do you work with?", a: "We work with 50 specialties, from primary care and behavioral health to DME, pharmacy and skilled nursing. If yours isn't listed, ask us." },
  { q: "What is CAQH, and why does it matter?", a: "CAQH ProView is the shared database most commercial payers use to check a provider's credentials. The profile must be complete and re-attested every 120 days, or applications stall. We set it up and keep it current for you." },
  { q: "Do you handle DME billing?", a: "Yes. DME billing is one of our specialties, from supplier enrollment and revalidation to claims with the documentation and modifiers durable medical equipment requires." },
  { q: "How often does Medicare enrollment need to be revalidated?", a: "Most providers revalidate every 5 years, and DME suppliers every 3 years. Medicare posts due dates in advance; we track them so billing privileges don't lapse." },
  // TODO(client): confirm before launch
  { q: "Do you sign a Business Associate Agreement (BAA)?", a: "Yes. Every engagement that involves protected health information starts with a signed BAA, and access is limited to what the work requires." },
  { q: "How is pricing structured?", a: "Credentialing is priced per provider and payer. Billing is usually a percentage of collections. You get a written quote after the free review." },
  { q: "Do you work with practices in every state?", a: "Yes. We enroll and license providers in all 50 states, including telehealth providers who see patients across state lines." },
];

export const contact = {
  title: "Let's Identify What's Holding Your Revenue Back",
  titleHighlight: "Revenue", // orange marker word in the contact page headline
  body: "Tell us a little about your practice and the support you need. Our team will reach out to discuss how we can help.",
  phiNotice: "Please don't include patient names or other health information in this form.",
  providerOptions: ["1", "2–5", "6–20", "21–50", "50+"],
  needs: ["Credentialing", "Medical billing", "Licensing", "Not sure yet"],
  // Example text shown inside the empty fields. Generic on purpose: no real names, domains or practices.
  placeholders: {
    name: "First and last name",
    email: "name@yourpractice.com",
    phone: "(555) 555-0123",
    practice: "Your practice or group name",
    providers: "Select a range",
    state: "e.g. Texas, or multiple",
    message: "e.g. Adding two new NPs in January; need Medicare and BCBS enrollment.",
  },
  consent: { lead: "I agree to", privacyLabel: "the Privacy Policy", join: "and to", body: "Kram RCM contacting me about this request by phone or email." },
  // Orange band around the form (wording follows the live site's "Feel free to connect with us")
  band: {
    title: "Feel free to connect with us",
    body: "Contact us today for all your provider credentialing and enrollment needs. We're here to make onboarding seamless and efficient.",
  },
  formTitle: "Request your free practice review",
  submit: "Request my free review",
  responseTime: null as string | null, // TODO(client): e.g. "We reply within one business day"
  bookingUrl: null as string | null, // TODO(client): calendar link
  bookingLabel: "Pick a time",
};

/* ---------------- Home ---------------- */

export const statement = {
  muted: "One partner for everything between a new provider and a",
  strong: "paid claim.",
};

// "What about us" block from the live homepage, tightened for scanning. Full mission stays on /about-us.
export const aboutIntro = {
  eyebrow: "About us",
  // Rendered as: {titleStart} <highlight>{titleHighlight}</highlight> {titleEnd}
  titleStart: "Your",
  titleHighlight: "trusted partner",
  titleEnd: "in revenue cycle",
  body: "Credentialing, enrollment, medical billing and denial management, handled by one team so yours can stay with patients.",
  // From the live site: "Through transparency, dedication, and innovation…"
  pillars: [
    { title: "Transparency", body: "Weekly status updates" },
    { title: "Dedication", body: "One accountable team" },
    { title: "Accuracy", body: "Checked before sending" },
  ],
  link: "More about Kram",
  photoMainAlt: "A physician reviewing a patient file with a smiling colleague",
  photoInsetAlt: "A smiling clinician in a white coat with arms crossed",
};

// "Why choose KRAM for medical billing?" from the live About page, shortened. Used on home and /about-us.
export const billingWhy = {
  eyebrow: "Why choose us",
  titleStart: "Why choose Kram for",
  titleHighlight: "medical billing?",
  paragraphs: [
    "Accurate, on-time billing is the backbone of a healthy practice. Our team works to maximize your revenue, reduce claim denials and speed up reimbursements, across medical billing, denial management and DME billing.",
    "We pair industry knowledge and modern tools with a client-first approach: transparent reporting, compliant processes and a focus on results, held to high standards of integrity and professionalism.",
  ],
  benefits: [
    "Maximize collections",
    "Fewer claim denials",
    "Faster reimbursements",
    "DME billing expertise",
  ],
  link: "See billing services",
  photoAlt: "A billing team working on laptops at a shared desk",
  // Floating card on the photo: an illustration of a claim moving through billing, no figures.
  tracker: {
    title: "Claim status",
    note: "Tracked from submission to payment",
    steps: ["Submitted", "Scrubbed", "Paid"],
  },
};

// Closing CTA in the footer. Body is the live site's "Feel free to connect with us" line.
export const closing = {
  titleStart: "Ready to Simplify Provider Enrollment and Improve Your",
  titleHighlight: "Revenue Cycle?",
  body: "Talk to us about credentialing, enrollment or billing. We'll make onboarding simple and efficient.",
};

// Gray footer under the closing band. The tagline is split so its last words get the orange accent.
export const footer = {
  taglineStart: "Accuracy you can",
  taglineHighlight: "count on.",
  blurb: "Credentialing, medical billing and licensing for US healthcare practices, run by one accountable team.",
  columns: { company: "Company", services: "Services", follow: "Follow" },
  contact: { call: "Call us", email: "Email us", visit: "Visit us" },
  wordmark: "KRAM RCM", // decorative giant type at the bottom (aria-hidden; the logo carries the name)
  backToTop: "Back to top",
};

/* ---------------- About page ---------------- */

export const about = {
  kicker: "About Kram RCM",
  titleStart: "Your",
  titleHighlight: "Partner",
  titleEnd: "in Credentialing and Revenue Cycle Management",
  body: "We take the administrative load of enrollment, credentialing and billing off your team, so providers can focus on patients and the practice gets paid on time.",
  mission: {
    title: "Why We Exist",
    // Client copy from kramhealthcare.com/about-us
    paragraphs: [
      "At Kram RCM, our mission is to empower healthcare providers and organizations by delivering reliable, efficient, and compliant revenue cycle management solutions. We specialize in provider enrollment, credentialing, medical billing, denial management, and DME billing, ensuring that every step of the process is handled with accuracy and care.",
      "We understand the challenges healthcare professionals face, from navigating complex payer requirements to resolving claim denials and maintaining steady cash flow. That's why we are committed to removing administrative burdens so providers can focus on what truly matters: delivering quality care to patients.",
      "Through transparency, dedication, and innovation, we strive to become a trusted partner to providers and healthcare organizations. Our goal is not just to manage billing and credentialing, but to optimize revenue cycles, minimize errors, and build long-term success for every client we serve.",
    ],
  },
  values: [
    { title: "Accuracy first", body: "Applications and claims are checked before they go out, because a clean first submission is the fastest path to approval and payment." },
    { title: "Transparent Status Updates", body: "You always know where each enrollment and claim batch stands, who owns the next step, and when it is due." },
    // TODO(client): confirm before launch
    { title: "Compliance by default", body: "Signed BAAs, minimum-necessary access and audit-ready records on every engagement." },
    { title: "Long-term partnership", body: "We stay after go-live: re-attestations, revalidations and payer changes are tracked for as long as you work with us." },
  ],
  // TODO(client): founding year, leadership names + headshots, where the team works
};

/* ---------------- Specialties page ---------------- */

export const specialtyGroups = [
  { name: "Primary & urgent care", items: ["Family Medicine", "Internal Medicine", "Primary Care", "Pediatrics", "Urgent Care", "Multi-Specialty Practices", "Telehealth Providers"] },
  { name: "Medical specialties", items: ["Cardiology", "Dermatology", "Neurology", "Gastroenterology", "Endocrinology", "Pulmonology", "Nephrology", "Rheumatology", "Oncology", "Infectious Disease", "Sleep Medicine", "Radiology", "Anesthesiology", "Angioplasty", "RMI"] },
  { name: "Surgical & procedural", items: ["Orthopedics", "General Surgery", "Plastic Surgery", "Urology", "ENT (Otolaryngology)", "Ophthalmology", "Eye Care", "OB/GYN", "Podiatry", "Pain Management"] },
  { name: "Behavioral health", items: ["Psychiatry & Behavioral Health", "Mental Health Clinics", "Behavioral Health & Mental Health Facilities", "Addiction Treatment Centers", "PRTF Enrollment"] },
  { name: "Therapy & rehab", items: ["Physical Therapy", "Occupational Therapy", "Speech Therapy", "Chiropractic Care"] },
  { name: "Post-acute & equipment", items: ["Home Health", "Hospice Care", "Skilled Nursing Facilities (SNF)", "Durable Medical Equipment (DME)"] },
  { name: "Pharmacy & dental", items: ["Pharmacy", "Retail Pharmacy", "Specialty Pharmacy", "Pharmacist Enrollment Services", "Dental Billing Support"] },
];

/* ---------------- Home: Medallion-style section copy ---------------- */

export const servicesSection = {
  title: "One partner for everything between a new provider and a paid claim",
  body: "Use one service or all three. Either way you work with a single accountable team.",
  learnMore: "Learn more",
};

export const processSection = {
  title: "How we work",
  body: "What happens after you reach out, from the first review to a status report every week.",
};

// TODO(client): confirm before launch (weekly report, named owner per item)
export const productSection = {
  title: "Every status, every week, in one report",
  body: "Every enrollment, claim batch and denial has a status you can see, from submitted to approved or paid. A weekly report adds the next step and who owns it, so you never have to ask where something stands.",
  link: "See how we work",
  linkHref: "/services",
};

export const specialtiesSection = {
  // Rendered as: {titleStart} [orange {specialties.length}] {titleEnd}
  titleStart: "Know-how across",
  titleEnd: "specialties",
  body: "Every specialty has its own payers, codes and paperwork. We know where each one gets stuck.",
  link: "See all specialties",
};


// Home payer strip, requested by the client (Nov 12 2026, "Can be added to website"). Logos (Nov 13 2026) are the public
// Wikimedia Commons / Wikipedia files in public/payers; they are trademarks shown only to say we work with that payer.
// Payers with no `logo` fall back to a text wordmark (no usable file found).
// TODO(client): confirm the payer list and that the logos may be used; swap in official artwork if they have it.
type PayerLogo = { src: string; w: number; h: number };
export type Payer = { name: string; logo?: PayerLogo };
const p = (name: string, logo?: PayerLogo): Payer => ({ name, logo });

export const payers: {
  titleStart: string; titleHighlight: string; titleEnd: string; body: string; rows: Payer[][];
} = {
  // Rendered as: {titleStart} <highlight>{titleHighlight}</highlight> {titleEnd}
  titleStart: "We work with",
  titleHighlight: "all",
  titleEnd: "major payers",
  body: "We enroll and credential providers across every major insurance network: Medicare, Medicaid and commercial payers nationwide.",
  rows: [
    [
      p("Blue Cross Blue Shield", { src: "/payers/bcbs.svg", w: 216, h: 45 }),
      p("Aetna", { src: "/payers/aetna.svg", w: 121, h: 30 }),
      p("Anthem", { src: "/payers/anthem.svg", w: 1000, h: 224 }),
      p("UnitedHealthcare", { src: "/payers/uhc.svg", w: 160, h: 50 }),
      p("Cigna", { src: "/payers/cigna.png", w: 221, h: 205 }),
      p("Humana", { src: "/payers/humana.svg", w: 312, h: 66 }),
      p("Medicare", { src: "/payers/medicare.svg", w: 197, h: 28 }),
      p("Medicaid"),
    ],
    [
      p("Innovation Health"),
      p("Johns Hopkins EHP"),
      p("TRICARE", { src: "/payers/tricare.svg", w: 1217, h: 610 }),
      p("Magellan Health", { src: "/payers/magellan.png", w: 195, h: 72 }),
      p("Kaiser Permanente", { src: "/payers/kp.svg", w: 486, h: 55 }),
      p("Optum", { src: "/payers/optum.svg", w: 708, h: 205 }),
      p("CareFirst"),
    ],
  ],
};

export const faqSection = {
  title: "Questions practices ask us first",
  // Rendered after the title: "Can't find your answer? Call {phone} and we'll walk you through it."
  bodyLead: "Can't find your answer? Call",
  bodyTail: "and we'll walk you through it.",
};

/* ---------------- Inner-page showpieces (About, Services, Specialties) ---------------- */
// Sample data in the visuals is generic and labeled "Sample, illustrative": never add real payers, clients, people or counts.

export const aboutPage = {
  sheet: {
    title: "Claim review",
    tag: "Sample, illustrative",
    fields: ["Provider", "Payer", "Service", "Amount"],
    steps: ["Provider enrolled", "Eligibility verified", "Claim scrubbed", "Submitted to payer", "Payment posted"],
    stamp: "Clean claim",
    chip: "Weekly status report",
    chipState: "Sent",
  },
  missionLabel: "Our mission",
  missionBadge: "years of combined industry experience",
  valuesTitle: "Four commitments on every account",
  valuesLabel: "How we work",
};

export const servicesPage = {
  titleStart: "Everything from enrollment to",
  titleMark: "payment",
  body: "Three services that cover the full revenue cycle. Use one, or hand us all three and work with a single accountable team.",
  cycle: [
    { label: "Enroll", icon: "file" },
    { label: "Verify", icon: "shield" },
    { label: "Submit", icon: "receipt" },
    { label: "Follow up", icon: "phone" },
    { label: "Post", icon: "chart" },
    { label: "Reconcile", icon: "calculator" },
  ] as { label: string; icon: IconName }[],
  cycleCenter: { top: "Revenue cycle", main: "One team", sub: "for every step" },
  cycleAria: "The revenue cycle: enroll, verify, submit, follow up, post, reconcile",
  sample: "Sample, illustrative",
  tracker: {
    title: "Enrollment tracker",
    rows: [
      { label: "CAQH profile", status: "Attested", pct: 100, tone: "done" },
      { label: "Medicare enrollment", status: "In review", pct: 60, tone: "review" },
      { label: "Commercial payer", status: "Submitted", pct: 30, tone: "sent" },
      { label: "Medicaid enrollment", status: "Approved", pct: 100, tone: "done" },
    ] as { label: string; status: string; pct: number; tone: "done" | "review" | "sent" }[],
  },
  claimLane: {
    title: "Claim lane",
    steps: ["Eligibility checked", "Claim scrubbed", "Submitted", "Paid"],
    denial: ["Denial received", "Appeal filed", "Paid on appeal"],
    denialLabel: "If a claim is denied",
  },
  licenseLane: {
    title: "State license",
    steps: ["Application prepared", "Primary-source verification", "Board review", "License issued"],
  },
  capabilities: "capabilities",
};

export const specialtiesPage = {
  body: "Each specialty has its own payers, prior authorization rules and enrollment paperwork. We already know where each one gets stuck.",
  dialCenter: "specialties",
  featured: { title: "Specialties we see most", label: "Where we go deepest", cardLink: "See what we cover" },
  explorer: {
    label: "Every specialty",
    title: "Find your specialty",
    search: "Search specialties",
    placeholder: "Try “Cardiology” or “DME”",
    all: "All",
    showing: "Showing",
    of: "of",
    empty: "No match for that search.",
    emptyHelp: "If it bills to US payers, we can most likely enroll and bill for it. Ask us.",
  },
};

/* ---------------- Home: "Anatomy of a clean claim" ---------------- */
// Illustrative claim form (no real data). Each field's `k` ties it to the check with the same number; 0 = no check.
export const claimAnatomy = {
  title: "Anatomy of a clean claim",
  body: "Denials are cheaper to prevent than to appeal. Here is what we check before a claim goes to the payer.",
  hint: "Hover or focus a check to see where it applies on the form.",
  formTitle: "Claim form",
  sample: "Sample, illustrative",
  fields: [
    { label: "Patient", k: 0, w: 70 },
    { label: "Insured ID", k: 1, w: 58 },
    { label: "Rendering provider NPI", k: 2, w: 64 },
    { label: "Place of service", k: 0, w: 40 },
    { label: "Diagnosis (ICD-10)", k: 3, w: 52 },
    { label: "Procedure (CPT)", k: 3, w: 44 },
    { label: "Prior authorization", k: 4, w: 60 },
    { label: "Charges", k: 5, w: 36 },
  ],
  checks: [
    { title: "Eligibility Verified", body: "Coverage and benefits are verified before the visit is billed." },
    { title: "Provider Enrollment Verified", body: "The rendering provider is enrolled with that payer and the NPI lines up." },
    { title: "Diagnosis and Procedure Codes Verified", body: "Codes are checked against each other before anything is submitted." },
    { title: "Prior Authorization Confirmed", body: "Required approvals are in place and attached to the claim." },
    { title: "Charges and Modifiers Verified", body: "Units, modifiers and amounts are checked so the claim pays right the first time." },
  ],
  link: "See our billing service",
  href: "/services#billing",
};

/* ---------------- Calculator + Contact showpieces ---------------- */
// Sample data only. Never add real payers, clients, people or amounts.

export const calculatorPage = {
  chart: {
    title: "Unbilled revenue by days waiting",
    tag: "Sample, illustrative",
    bars: [
      { label: "0–30 days", h: 30 },
      { label: "31–60", h: 52 },
      { label: "61–90", h: 78 },
      { label: "90+", h: 100 },
    ],
    callout: "Can't bill until enrolled",
    caption: "Every day out of network adds to the stack.",
  },
  daysTrack: { title: "Time out of network", marks: ["0", "90", "180"] },
  timelinesTitle: "How long enrollment usually takes",
  timelinesBody: "Typical timelines after a complete application. Payer processing varies by state and plan.",
  timelinesNote: "We send a status report every week until each one is approved.",
};

export const contactPage = {
  card: {
    title: "Free practice review",
    tag: "What we look at",
    rows: ["Your payers", "Your providers", "Open A/R and denials"],
    resultLabel: "Your Results",
    result: "Where Revenue Is Being Lost",
    footer: "Written quote. No commitment until you sign.",
  },
  channelsTitle: "Connect with us your way",
  nextTitle: "What happens next",
  steps: [
    { title: "We'll get back to you", body: "We schedule a free consultation at your convenience." },
    { title: "We review your practice", body: "We look at your payers, providers and open A/R, and show you where revenue is stuck." },
    { title: "You get a written quote", body: "No commitment until you sign." },
  ],
};

/* ---------------- Contact form emails (src/emails/contact.ts) ---------------- */
// Two emails per submission: the lead to the team (must send) and a confirmation to the visitor (best effort).
// The confirmation never echoes free text the visitor typed (message, practice, state): otherwise anyone could
// use the form to send their own text to any address from our domain. "Next steps" reuses contactPage.steps.
export const contactEmails = {
  confirmation: {
    subject: "We received your request | Kram RCM",
    preheader: "A member of our team will reach out to schedule your free practice review.",
    eyebrow: "Request received",
    heading: "Thanks, {name}. We'll be in touch.", // {name}: first name, or dropped when it looks unsafe
    headingNoName: "Thanks. We'll be in touch.",
    body: "We received your request for a free practice review. A member of our team will reach out by phone or email to find a time that works for you.",
    summaryTitle: "Your request",
    summaryRows: { needs: "Services", providers: "Providers", submitted: "Submitted" },
    stepsTitle: "What happens next",
    sooner: "Need to talk sooner?",
    soonerBody: "Call us, or reply to this email and it comes straight to our team.",
    callLabel: "Call", // button: "Call (645) 465-0111"
    privacy: "For your privacy, please don't send patient names or other health information by email.",
    footerWhy: "You're receiving this one-time email because you requested a free practice review on our website. If that wasn't you, you can ignore it.",
  },
  lead: {
    eyebrow: "New website inquiry",
    replyLabel: "Reply to", // button: "Reply to Jane"
    callLabel: "Call",
    detailsTitle: "Details",
    messageTitle: "Message",
    noMessage: "No message left.",
    rows: { email: "Email", phone: "Phone", practice: "Practice", providers: "Providers", state: "State", needs: "Services" },
    footer: "Hit reply to answer {name} directly. They got an automatic confirmation that we'll be in touch.",
  },
  website: { label: "kramrcm.com", href: siteUrl },
};
