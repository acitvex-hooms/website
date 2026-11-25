import { useState, type FormEvent } from "react";
import { useLocation } from "react-router-dom";
import { Sec } from "../components/ui";
import { ORG_TYPES } from "../content/pilot";
import { trackB2bEvent } from "../lib/analytics";
import { leadSource, submitApplication } from "../lib/leads";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const FIELDS = [
  ["organisation", "Organisation", "text"],
  ["role", "Your role", "text"],
  ["country", "Country", "text"],
  ["group", "Which group of people", "text"],
  ["headcount", "How many people", "text"],
  ["timeframe", "Timeframe", "text"],
  ["name", "Your name", "text"],
  ["email", "Work email", "email"],
] as const;

export function PilotApplyPage() {
  const location = useLocation();
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [pending, setPending] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    const email = value("email");
    const consent = data.get("consent") === "yes";
    if (!EMAIL.test(email)) {
      setError("Enter a valid work email.");
      return;
    }
    if (!consent) {
      setError("Consent is required before an application can be sent.");
      return;
    }
    const required = [
      "organisation",
      "role",
      "country",
      "organisationType",
      "group",
      "headcount",
      "currentProvision",
      "timeframe",
      "name",
    ];
    if (required.some((key) => !value(key))) {
      setError("Complete every field.");
      return;
    }
    setError("");
    setPending(true);
    try {
      await submitApplication({
        organisation: value("organisation"),
        role: value("role"),
        country: value("country"),
        organisationType: value("organisationType"),
        group: value("group"),
        headcount: value("headcount"),
        currentProvision: value("currentProvision"),
        timeframe: value("timeframe"),
        name: value("name"),
        email,
        consent: true,
        source: value("source") || leadSource(location.search),
        intent: "application",
      });
      trackB2bEvent("pilot_application_submitted", {
        source: value("source") || leadSource(location.search),
      });
      setDone(true);
    } finally {
      setPending(false);
    }
  }

  return (
    <Sec className="sec-page-hero">
      <h1 className="page-title">Apply to the pilot</h1>
      <p className="page-lede b2b-lede">
        Tell us about the organisation and the people you want exercise delivery
        for. This does not book a call, and it does not start a pilot.
      </p>
      {done ? (
        <p className="paper-success" role="status">
          Application received. We will reply to the work email you entered.
          Nothing has been booked.
        </p>
      ) : (
        <form className="apply-form" onSubmit={onSubmit}>
          {FIELDS.slice(0, 3).map(([name, label, type]) => (
            <Field key={name} name={name} label={label} type={type} />
          ))}
          <label className="paper-label" htmlFor="organisationType">
            Organisation type
          </label>
          <select id="organisationType" name="organisationType" required defaultValue="">
            <option value="" disabled>
              Select one
            </option>
            {ORG_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {FIELDS.slice(3, 6).map(([name, label, type]) => (
            <Field key={name} name={name} label={label} type={type} />
          ))}
          <label className="paper-label" htmlFor="currentProvision">
            Current exercise provision
          </label>
          <textarea
            id="currentProvision"
            name="currentProvision"
            required
            rows={4}
            placeholder="How exercise is provided today, if it is provided at all."
          />
          {FIELDS.slice(6).map(([name, label, type]) => (
            <Field key={name} name={name} label={label} type={type} />
          ))}
          <input type="hidden" name="source" value={leadSource(location.search)} />
          <label className="consent-row">
            <input type="checkbox" name="consent" value="yes" required />
            <span>
              I confirm I am applying for my organisation and that activeX may
              contact me about this pilot. Clinical decisions remain with the
              responsible clinician.
            </span>
          </label>
          {error && <p className="paper-error">{error}</p>}
          <button type="submit" className="paper-submit" disabled={pending}>
            {pending ? "Sending" : "Submit application"}
          </button>
        </form>
      )}
    </Sec>
  );
}

function Field({
  name,
  label,
  type,
}: {
  name: string;
  label: string;
  type: string;
}) {
  return (
    <>
      <label className="paper-label" htmlFor={name}>
        {label}
      </label>
      <input id={name} name={name} type={type} required autoComplete="on" />
    </>
  );
}
