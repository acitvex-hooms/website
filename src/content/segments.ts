export type SegmentId = "clinics" | "hospitals" | "tourism";

export type SegmentCopy = {
  id: SegmentId;
  path: string;
  eyebrow: string;
  title: string;
  lede: string;
  cta: { label: string; to: string };
  proofs: { title: string; text: string }[];
  engagementTitle: string;
  engagement: string[];
  faq: { q: string; a: string }[];
};

export const segments: Record<SegmentId, SegmentCopy> = {
  clinics: {
    id: "clinics",
    path: "/for-clinics",
    eyebrow: "Longevity clinics",
    title: "The protocol ends in a PDF. The training never starts.",
    lede: "You already hold the consultation, the diagnostics, and the precautions. activeX is the delivery and adherence layer for the exercise half of that plan.",
    cta: { label: "Book a 30 minute call", to: "/book" },
    proofs: [
      {
        title: "Scope stays where it belongs",
        text: "The clinician sets precautions. activeX delivers individualised exercise inside those precautions and reports adherence and relevant observations back.",
      },
      {
        title: "Consent is part of the procedure",
        text: "Only relevant information moves, and only with consent. Health related data is stored on the activeX server, with security protocols in place. For the general public, the privacy policy applies.",
      },
      {
        title: "Someone qualified delivers it",
        text: "Ana, Hooms, or an activeX coach delivers the protocol.",
      },
    ],
    engagementTitle: "What a conversation covers",
    engagement: [
      "Which people the clinic wants exercise delivery for.",
      "Which precautions must travel with the programme.",
      "The clinic chooses 8, 12, or 16 weeks. There is no limit on who can be included for now.",
    ],
    faq: [
      {
        q: "Does activeX make clinical decisions?",
        a: "No. Clinical decisions remain with the clinician. activeX delivers individualised exercise within precautions the clinician has set.",
      },
      {
        q: "Can we see who is qualified to deliver?",
        a: "[VERIFY] Qualifications will be stated exactly, not summarised, before a clinic is asked to proceed.",
      },
    ],
  },
  hospitals: {
    id: "hospitals",
    path: "/for-hospitals",
    eyebrow: "Hospitals and medical groups",
    title: "Discharge is where the structured work stops.",
    lede: "People leave a cardiac, metabolic, or movement service and the gains fade. activeX is a continuity pathway with qualified supervision and reportable adherence.",
    cta: { label: "Start the protocol", to: "/protocol/apply" },
    proofs: [
      {
        title: "A handover, not a leaflet",
        text: "The service states who is suitable and which precautions apply. activeX carries exercise delivery after that point and keeps a record.",
      },
      {
        title: "An escalation route back",
        text: "When something concerning shows up in training, the practitioner stops inside scope and the observation goes back to the responsible clinician.",
      },
      {
        title: "Measures you can ask for",
        text: "Adherence, session completion, load progression, drop off timing, and the escalation log. No outcome figures are published.",
      },
    ],
    engagementTitle: "What the protocol asks of a service",
    engagement: [
      "The clinic chooses 8, 12, or 16 weeks. There is no limit on who can be included for now.",
      "A named clinician who remains responsible for clinical decisions.",
      "Consent from each person before any information moves.",
    ],
    faq: [
      {
        q: "Is this a clinical service?",
        a: "No. activeX does not diagnose, treat, prescribe, rehabilitate, or interpret medical information. It delivers exercise inside precautions the service has already set.",
      },
      {
        q: "Who is the protocol for?",
        a: "There is no limit on who can be included for now. The clinic chooses the people, and chooses 8, 12, or 16 weeks.",
      },
      {
        q: "What gets reported?",
        a: "Adherence and relevant observations. Clinical decisions stay with the clinician.",
      },
    ],
  },
  tourism: {
    id: "tourism",
    path: "/for-medical-tourism",
    eyebrow: "Medical tourism",
    title: "The package ends when the flight leaves.",
    lede: "activeX attaches an ongoing remote exercise programme to the package, delivered after the person is home, and branded to the operator.",
    cta: { label: "Book a 30 minute call", to: "/book" },
    proofs: [
      {
        title: "Delivery at a distance",
        text: "After the person is home, Ana, Hooms, or an activeX coach delivers the protocol and records sessions and completion. The public app does not include this protocol.",
      },
      {
        title: "Language and follow up",
        text: "[VERIFY] Which languages delivery can run in, and what completion looks like for a remote cohort. No retention rate is claimed.",
      },
      {
        title: "The operator stays the brand",
        text: "[VERIFY] How an operator's name appears on the programme. The clinical boundary does not change with the branding.",
      },
    ],
    engagementTitle: "What an engagement needs",
    engagement: [
      "The precautions the responsible clinician has set before the person travels home.",
      "A remote programme with a clear end point and a reporting rhythm.",
    ],
    faq: [
      {
        q: "Do you stay involved after the person flies home?",
        a: "Yes. The remote programme is the point. It is exercise delivery with adherence reporting, not a second clinical episode.",
      },
      {
        q: "Can this be branded to our package?",
        a: "[VERIFY] Branding rules for an operator are not set.",
      },
    ],
  },
};
