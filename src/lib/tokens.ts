export const C = {
  purple: "#7828FF",
  /** Lighter brand purple for tertiary accents (e.g. Mindset IQ) */
  purpleSoft: "#9B5CFF",
  blue: "#64BFF4",
  navy: "#272789",
  white: "#FFFFFF",
  offWhite: "#F9F9FA",
  lightGray: "#F3F4F6",
  text: "#1a1a2e",
  textMid: "#4a4a6a",
  textLight: "#7a7a9a",
  border: "#e5e7eb",
  cardBg: "#FFFFFF",
  gradient: "linear-gradient(135deg, #7828FF, #64BFF4)",
} as const;

/** Image treatment roles — pair with CSS classes in index.css */
export const IMG = {
  portraitRadius: 28,
  editorialRadius: 20,
  cardRadius: 16,
  productRadius: 16,
} as const;

/** Soft UI surface radii — mirrors CSS `--radius-*` */
export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
} as const;

/**
 * Soft UI shadows — prefer CSS vars so mobile/desktop scales stay in sync.
 * Use these in inline styles; definitions live in `src/index.css` `:root`.
 */
export const SHADOW = {
  soft: "var(--shadow-soft)",
  lift: "var(--shadow-lift)",
  featured: "var(--shadow-featured)",
  cta: "var(--shadow-cta)",
  focus: "var(--shadow-focus)",
  nav: "var(--shadow-nav)",
} as const;

/** Soft UI motion — mirrors `--duration-ui` / `--ease-ui` */
export const MOTION = {
  durationUi: 0.25,
  durationUiMs: "var(--duration-ui)",
  easeUi: "var(--ease-ui)",
} as const;

export const MAX = "1200px";
export const FONT = "'Montserrat', system-ui, -apple-system, sans-serif";

export type PageKey =
  | "home"
  | "app"
  | "iq"
  | "programs"
  | "pricing"
  | "coaching"
  | "coaches"
  | "shop"
  | "blog"
  | "apply"
  | "videoConsult"
  | "welcome"
  | "welcomeChallenge"
  | "privateCoaching"
  | "privateCoachingWelcome"
  | "about"
  | "hooms"
  | "hooman"
  | "results"
  | "contact"
  | "privacy"
  | "terms"
  | "refund"
  | "forClinics"
  | "forHospitals"
  | "forTourism"
  | "framework"
  | "theGap"
  | "pilot"
  | "pilotApply"
  | "book"
  | "forProfessionals"
  | "dataConsent";

export const PAGE_PATHS: Record<PageKey, string> = {
  home: "/",
  app: "/app",
  iq: "/app/iq-framework",
  programs: "/app/programs",
  pricing: "/app/pricing",
  coaching: "/coaching",
  coaches: "/coaches",
  shop: "/shop",
  blog: "/blog",
  apply: "/apply",
  videoConsult: "/video-consult",
  welcome: "/welcome",
  welcomeChallenge: "/welcome-challenge",
  privateCoaching: "/private-coaching",
  privateCoachingWelcome: "/private-coaching/welcome",
  about: "/about/ana",
  hooms: "/about/hooms",
  hooman: "/hooman",
  results: "/app/results",
  contact: "/contact",
  privacy: "/privacy",
  terms: "/terms",
  refund: "/refund",
  forClinics: "/for-clinics",
  forHospitals: "/for-hospitals",
  forTourism: "/for-medical-tourism",
  framework: "/framework",
  theGap: "/the-gap",
  pilot: "/pilot",
  pilotApply: "/pilot/apply",
  book: "/book",
  forProfessionals: "/for-professionals",
  dataConsent: "/data-and-consent",
};

/** Old consumer URLs that must keep working. Query strings are preserved by the caller. */
export const CONSUMER_REDIRECTS: Record<string, string> = {
  "/programs": "/app/programs",
  "/pricing": "/app/pricing",
  "/results": "/app/results",
  "/iq-framework": "/app/iq-framework",
  "/about": "/about/ana",
};

const B2B_PREFIXES = [
  "/for-clinics",
  "/for-hospitals",
  "/for-medical-tourism",
  "/framework",
  "/the-gap",
  "/pilot",
  "/book",
  "/for-professionals",
  "/data-and-consent",
];

export function isB2bPath(pathname: string) {
  return B2B_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

/** The public homepage is the clinical page. The membership promo stays on consumer routes. */
export function showConsumerPromo(pathname: string) {
  if (pathname === "/") return false;
  return !isB2bPath(pathname);
}

export const PATH_TO_PAGE: Record<string, PageKey> = Object.fromEntries(
  Object.entries(PAGE_PATHS).map(([k, v]) => [v, k as PageKey]),
) as Record<string, PageKey>;

export const CALENDLY = {
  hoomsCoaching: "https://calendly.com/hooms-activex/coaching-call-hooms",
} as const;

export function isPrivateCoachingPath(pathname: string) {
  return (
    pathname === PAGE_PATHS.privateCoaching ||
    pathname.startsWith(`${PAGE_PATHS.privateCoaching}/`)
  );
}
