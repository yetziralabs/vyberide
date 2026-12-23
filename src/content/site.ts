/**
 * Central content for the Vyberide public site.
 * FAQ, driver copy and contact details live here so they can be
 * updated in one place without touching layout code.
 *
 * Everything marked DRAFT is proposed copy that needs approval
 * from the Vyberide team before going live.
 */

/** Set to false to pause driver recruitment — the form is replaced with a notice. */
export const driverRecruitmentOpen = true;

/**
 * App store links, encoded in the QR codes and used by the "Open store" buttons.
 * DRAFT: these are placeholders — replace with the real listing URLs before launch.
 */
export const appLinks = {
  passenger: {
    ios: "https://apps.apple.com/app/vyberide/id0000000000",
    android: "https://play.google.com/store/apps/details?id=com.vyberide.app",
  },
  driver: {
    ios: "https://apps.apple.com/app/vyberide-driver/id0000000001",
    android: "https://play.google.com/store/apps/details?id=com.vyberide.driver",
  },
};
export type AppKind = keyof typeof appLinks;

/**
 * Footer columns. href: "app" / "driver-app" opens that app's download modal; null shows the item as "Soon"
 * (not clickable) until there's a real page or account to link to.
 */
export type FooterLink = { label: string; href: string | null };
export const footerLinks: { title: string; links: FooterLink[] }[] = [
  {
    title: "For Passengers",
    links: [
      { label: "Download Passenger App", href: "app" },
      { label: "Ride Safety", href: "/#safety" },
      { label: "FAQs", href: "/#faq" },
    ],
  },
  {
    title: "For Drivers",
    links: [
      { label: "Become a Driver", href: "/#drive" },
      { label: "Driver App", href: "driver-app" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Cookie Policy", href: "/cookies" },
    ],
  },
  {
    title: "Connect With Us",
    links: [
      // DRAFT: assumed handles — confirm each account exists and belongs to Vyberide before launch.
      { label: "Instagram", href: "https://www.instagram.com/vyberide" },
      { label: "Facebook", href: "https://www.facebook.com/vyberide" },
      { label: "LinkedIn", href: "https://www.linkedin.com/company/vyberide" },
      { label: "X", href: "https://x.com/vyberide" },
    ],
  },
];

/**
 * Details shown on the Privacy Policy page. Empty values appear there as a highlighted
 * "[Insert …]" placeholder, so fill these in before launch.
 */
export const privacyDetails = {
  effectiveDate: "", // e.g. "1 March 2027"
  lastUpdated: "",
  email: "", // e.g. "privacy@vyberide.com"
  website: "", // e.g. "https://vyberide.com"
  address: "", // registered business address
};

/** Cookie Policy dates (its contact email and website come from privacyDetails). */
export const cookieDetails = {
  effectiveDate: "",
  lastUpdated: "",
};

/** Terms & Conditions details (website and address come from privacyDetails). */
export const termsDetails = {
  effectiveDate: "",
  lastUpdated: "",
  supportEmail: "", // e.g. "support@vyberide.com"
};

/** Approved public contact channels. Empty = not yet published. */
export const contact = {
  email: "", // e.g. "hello@vyberide.com" once approved
  phone: "+234 906 205 0090",
  social: [] as { label: string; href: string }[],
};

export const pillars = [
  {
    n: "01",
    title: "Built around trust",
    body: "Clear pricing before you ride, clear information during it, and people you can reach when something isn't right.",
  },
  {
    n: "02",
    title: "Electric-first",
    body: "A fleet approach centred on electric vehicles, so the ride is quieter inside and cleaner at the kerb.",
  },
  {
    n: "03",
    title: "Designed for your journey",
    body: "From the moment you request to the moment you arrive, every step is meant to feel simple and calm.",
  },
];

export const steps = [
  { n: "01", title: "Request", body: "Set where you're going and request your ride in a few taps." },
  { n: "02", title: "Connect", body: "Get matched with an eligible driver and vehicle, and see who's coming." },
  { n: "03", title: "Move", body: "Settle in, follow your trip in real time, and arrive calm." },
];

export const safety = [
  {
    title: "Driver and vehicle checks",
    body: "Identity, licence and vehicle checks before anyone drives on the platform.",
    tag: "Planned for launch",
  },
  {
    title: "Trip transparency",
    body: "Driver, vehicle and route details visible in the app from pickup to drop-off.",
    tag: "In development",
  },
  {
    title: "Support and incident reporting",
    body: "A clear way to reach a real person and report anything that happens on a trip.",
    tag: "Planned for launch",
  },
  {
    title: "Responsible data handling",
    body: "We collect only what we need to run the service and explain exactly how it's used.",
    tag: "Policy in progress",
  },
];

export const driverPoints = [
  { title: "A newer kind of platform", body: "Be part of an electric-first service from its first day in Lagos." },
  { title: "Structured onboarding", body: "A clear path from sign-up to your first trip, with support along the way." },
  { title: "Respect on the road", body: "Riders who chose a calmer, premium service — and a team that listens to drivers." },
];

/** DRAFT: confirm the final eligibility list with operations before publishing. */
export const driverRequirements = [
  "Valid Nigerian driver's licence",
  "Clean driving record",
  "Smartphone with mobile data",
  "Willingness to complete identity and background checks",
  "Vehicle and EV requirements shared during onboarding",
];

export const faqs = [
  {
    q: "What is Vyberide?",
    a: "Vyberide is an electric ride-hailing platform that connects passengers with drivers for convenient and more sustainable transportation.",
  },
  {
    q: "How do I book a ride?",
    a: "Download the Vyberide passenger app, create an account, enter your pickup and destination, select your preferred ride, and confirm your booking.",
  },
  {
    q: "Are Vyberide rides electric?",
    a: "Vyberide focuses on electric mobility, connecting passengers with electric vehicles available on the platform.",
  },
  {
    q: "How can I become a Vyberide driver?",
    a: "Download the driver app, register your details, submit the required documents, and complete the verification process.",
  },
  {
    q: "What payment methods are available?",
    // Card only, to match the Terms & Conditions (section 7).
    a: "Vyberide supports card payments only. Cash and bank transfer are not accepted.",
  },
  {
    q: "Is my ride safe?",
    a: "Vyberide incorporates driver verification, ride tracking, emergency support, and other safety features to support a safer ride experience.",
  },
  {
    q: "Where is Vyberide available?",
    a: "Service availability depends on your location. Check the app to see whether Vyberide operates in your area.",
  },
  {
    q: "How can I contact Vyberide?",
    a: "You can reach our support team through the available support channels on our website or mobile application.",
  },
];
