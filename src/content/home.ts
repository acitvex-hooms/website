import { boundaryCopy } from "./boundary";

export const homeContent = {
  hero: {
    headline: "The consultation ends. The training never starts.",
    subhead:
      "The gap sits between the medical professional, who holds the clinical decisions, and the fitness professional, who delivers exercise inside agreed boundaries. Nobody currently carries the plan across, or carries relevant information back.",
    primaryCta: { label: "Book a 30 minute call", to: "/book" },
    secondaryCta: { label: "Start the protocol", to: "/protocol/apply" },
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
      "A protocol delivered by Ana, Hooms, or an activeX coach.",
      "A methodology that governs exercise selection and load.",
      "Qualified practitioners who work inside stated boundaries.",
    ],
    link: { label: "See the framework", to: "/framework" },
  },
  boundary: boundaryCopy,
  platform: {
    title: "The app is for individuals.",
    lede: "The activeX app is training and nutrition logging for regular people. It does not include the longevity protocol. Clinics work with Ana, Hooms, or an activeX coach.",
    link: { label: "See the app", to: "/app" },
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
    lede: "A clinic receives a record of delivery. No outcome figures are published.",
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
    note: "The protocol is delivered by Ana, Hooms, or an activeX coach.",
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
        image: "/images/hooms-stage.jpg",
        alt: "Hooms on the Classic Physique stage",
      },
    ],
  },
  paper: {
    title: "The Gap Between Fitness and Medical Professionals",
    description:
      "Ana Coppola's proposal. The medical professional holds responsibility for medical decisions. The fitness professional delivers individualised exercise within agreed boundaries. Nobody crosses the line.",
    button: "Email me the paper",
    success: "The paper has been emailed to you from info@activex.fit.",
  },
  pilot: {
    title: "A protocol of 8, 12, or 16 weeks.",
    lede: "The clinic chooses the length. There is no limit on who can be included for now. Ana, Hooms, or an activeX coach delivers the protocol.",
    points: [
      "The clinic chooses 8, 12, or 16 weeks.",
      "There is no limit on the population for now.",
      "Adherence, session completion, load progression, drop off timing, and the escalation log are recorded.",
    ],
    link: { label: "Read the protocol", to: "/protocol" },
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
        a: "Only information that is relevant to exercise delivery moves, and only with consent. What is shared, in which direction, who sees it, and how a person withdraws is described on the data and consent page. Health related data is stored on the activeX server, with security protocols in place. For the general public, the privacy policy applies.",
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
        q: "How long does a protocol run?",
        a: "The clinic chooses 8, 12, or 16 weeks. There is no limit on who can be included for now.",
      },
    ],
  },
  close: {
    title: "Two ways to start.",
    lede: "A director who has decided can start the protocol. A director who is still reading can book a call. Neither path is blocked by the other.",
    primaryCta: { label: "Book a 30 minute call", to: "/book" },
    secondaryCta: { label: "Start the protocol", to: "/protocol/apply" },
  },
} as const;
