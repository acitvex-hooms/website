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
  whatsapp: string;
  email: string;
  consent: true;
  source: string;
  intent: "application";
};

/** Emails the proposal PDF to the address entered, and notifies info@activex.fit. */
export async function postLead(lead: PaperLead): Promise<{ ok: true }> {
  const res = await fetch("/api/paper", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: lead.email, source: lead.source }),
  });
  if (!res.ok) {
    throw new Error("Could not send the paper.");
  }
  return { ok: true };
}

/** Emails the protocol application to info@activex.fit and a copy to the applicant. */
export async function submitApplication(lead: ApplicationLead): Promise<{ ok: true }> {
  const res = await fetch("/api/protocol-apply", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(lead),
  });
  if (!res.ok) {
    throw new Error("Could not send application.");
  }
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
