import { boundaryCopy } from "./boundary";

export const homeContent = {
  hero: {
    headline: "The consultation ends. The training never starts.",
    subhead:
      "The gap sits between the medical professional, who holds the clinical decisions, and the fitness professional, who delivers exercise inside agreed boundaries. Nobody currently carries the plan across, or carries relevant information back.",
    primaryCta: { label: "Book a 30 minute call", to: "/book" },
    secondaryCta: { label: "Apply to the pilot", to: "/pilot/apply" },
  },
  segments: {
    kicker: "Who this is for",
    title: "Three organisations. One missing layer.",
    items: [
      {
        title: "Longevity clinics",
        problem:
          "They sell diagnostics and protocols, then hand the person a PDF. Nothing delivers or tracks the exercise half of the plan.",
        to: "/for-clinics",
      },
      {
        title: "Hospitals and medical groups",
        problem:
          "People finish a supervised programme, go home, and the capacity fades within months. There is no structured handover to anyone qualified.",
        to: "/for-hospitals",
      },
      {
        title: "Medical tourism",
        problem:
          "A package ends when the person flies home. There is no continuity, no follow up, and no measurable record to show.",
        to: "/for-medical-tourism",
      },
    ],
  },
  gap: {
    title: "The information stops at the door.",
    lede: "What is missing is not another qualification. It is a practical referral and communication procedure, with consent and data protection, that both sides will actually use.",
    panels: [
      "The client brings a blood test to the trainer.",
      "The trainer is not qualified to read it.",
      "The clinician never hears what happened in the gym.",
      "The person navigates two unconnected relationships.",
    ],
    link: { label: "Read the proposal", to: "/the-gap" },
  },
  what: {
    title: "What activeX is",
    statements: [
      "A delivery platform that already runs.",
      "A methodology that governs exercise selection and load.",
      "Qualified practitioners who work inside stated boundaries.",
    ],
    link: { label: "See the framework", to: "/framework" },
  },
  boundary: boundaryCopy,
  platform: {
    title: "A system that already runs",
    lede: "A clinic does not commission new software. Programs, an exercise library with cues, and tracking are already the delivery and reporting surface.",
    screens: [
      {
        src: "/images/app-home.png",
        alt: "activeX program home screen",
        label: "Program",
      },
      {
        src: "/images/coaches-app.webp",
        alt: "activeX exercise library with cues",
        label: "Exercise library",
      },
    ],
  },
  measurement: {
    title: "If it cannot be measured, it cannot be handed back.",
    lede: "A pilot partner receives a record of delivery. No outcome figures are published until a pilot has produced them and the organisation has approved them in writing.",
    items: [
      "Adherence rate",
      "Session completion",
      "Load progression",
      "Drop off timing",
      "The escalation log",
    ],
  },
  practitioners: {
    title: "The practitioners",
    note: "[VERIFY] Whether a pilot is delivered by Ana and Hooms personally, by a vetted practitioner network, or by the organisation's own staff.",
    people: [
      {
        name: "Ana Coppola",
        text: "Nearly twenty years in practice, and the author of the proposal this site is built on. She delivers individualised exercise within precautions set by the responsible clinician.",
        to: "/about/ana",
        image: "/images/ana-hero.webp",
        alt: "Ana Coppola",
      },
      {
        name: "Hooms",
        text: "Male body composition and strength, including the men over 40 that clinics find hardest to keep training. He works inside the same stated boundaries.",
        to: "/about/hooms",
        image: "/images/hooms-portrait.webp",
        alt: "Hooms",
      },
    ],
  },
  paper: {
    title: "The Gap Between Fitness and Medical Professionals",
    description:
      "Ana Coppola's proposal. The medical professional holds responsibility for medical decisions. The fitness professional delivers individualised exercise within agreed boundaries. Nobody crosses the line.",
    coverNote: "[VERIFY] Paper cover image and PDF file.",
    button: "Email me the paper",
    success:
      "Your email is recorded. The paper file is [VERIFY] and is not available for download yet.",
  },
  pilot: {
    title: "A pilot, not a promise",
    lede: "One organisation. Exercise delivery that is tracked and handed back. What will be measured is stated in the future tense, because there are no pilot results yet.",
    points: [
      "[VERIFY] Who the first pilot is for, including population and cohort size.",
      "[VERIFY] What participating involves, and how long it runs.",
      "Adherence, session completion, load progression, drop off timing, and the escalation log will be recorded.",
    ],
    link: { label: "Read the pilot terms", to: "/pilot" },
  },
  faq: {
    title: "Questions a clinical director asks first",
    items: [
      {
        q: "Who is liable?",
        a: "[VERIFY] Clinical decisions remain with the clinician. The liability position for a partner organisation needs legal review before this answer is published.",
      },
      {
        q: "What data moves, and with whose consent?",
        a: "Only information that is relevant to exercise delivery moves, and only with consent. What is shared, in which direction, who sees it, and how a person withdraws is described on the data and consent page. [VERIFY] Storage location and any transfer of health data.",
      },
      {
        q: "What qualifications does the delivery side hold?",
        a: "[VERIFY] Ana Coppola's qualifications, written exactly as they should appear, and the standard required of anyone else who delivers.",
      },
      {
        q: "What happens when something concerning shows up in training?",
        a: "The practitioner stops inside their scope and reports the observation back to the responsible clinician through the escalation log. activeX does not interpret medical information.",
      },
      {
        q: "What does it cost a clinic?",
        a: "[VERIFY] The commercial model is not set. No price is published until it is.",
      },
      {
        q: "How long does a pilot run?",
        a: "[VERIFY] Pilot length, cohort size, and population are not set.",
      },
    ],
  },
  close: {
    title: "Two ways to start.",
    lede: "A director who has decided can apply to the pilot. A director who is still reading can book a call. Neither path is blocked by the other.",
    primaryCta: { label: "Book a 30 minute call", to: "/book" },
    secondaryCta: { label: "Apply to the pilot", to: "/pilot/apply" },
  },
} as const;
