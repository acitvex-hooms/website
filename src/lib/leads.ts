export type LeadIntent = "paper" | "application";

export type PaperLead = {
  email: string;
  source: string;
  intent: "paper";
};

export type ApplicationLead = {
  organisation: string;
  role: string;
  country: string;
  organisationType: string;
  group: string;
  headcount: string;
  currentProvision: string;
  timeframe: string;
  name: string;
  email: string;
  consent: true;
  source: string;
  intent: "application";
};

/**
 * Stub. Replace this function when a single provider (for example Klaviyo) is chosen.
 * Callers should treat a resolved `{ ok: true }` as recorded.
 */
export async function postLead(_lead: PaperLead): Promise<{ ok: true }> {
  return { ok: true };
}

/** Stub. Same provider hook as postLead, kept separate so the forms do not share a payload. */
export async function submitApplication(
  _lead: ApplicationLead,
): Promise<{ ok: true }> {
  return { ok: true };
}

/** utm_source, otherwise the referring path on this site, otherwise the referrer host. */
export function leadSource(search: string): string {
  const utm = new URLSearchParams(search).get("utm_source")?.trim();
  if (utm) return utm.slice(0, 120);
  if (typeof document === "undefined") return "direct";
  try {
    if (!document.referrer) return "direct";
    const url = new URL(document.referrer);
    if (url.origin === window.location.origin) return url.pathname || "direct";
    return url.hostname;
  } catch {
    return "direct";
  }
}
