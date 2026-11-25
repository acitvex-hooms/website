/** Single source for the scope statement. Do not paraphrase this on a page. */
export const BOUNDARY_SENTENCE =
  "activeX delivers individualised exercise within precautions set by the responsible clinician, and reports adherence and relevant observations back. Clinical decisions remain with the clinician.";

export const boundaryCopy = {
  title: "The boundary",
  doesTitle: "What activeX does",
  does: [BOUNDARY_SENTENCE],
  doesNotTitle: "What activeX does not do",
  doesNot: [
    "Does not diagnose.",
    "Does not treat.",
    "Does not prescribe.",
    "Does not rehabilitate.",
    "Does not interpret medical information.",
  ],
} as const;
