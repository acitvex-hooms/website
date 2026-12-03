export type B2bEvent =
  | "paper_download"
  | "call_booked"
  | "pilot_application_submitted";

/** Meta Pixel custom event plus a dataLayer push for the existing GTM container. */
export function trackB2bEvent(
  event: B2bEvent,
  params?: Record<string, unknown>,
) {
  if (typeof window.fbq === "function") {
    window.fbq("trackCustom", event, params ?? {});
  }
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...(params ?? {}) });
}
