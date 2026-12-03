import { Link } from "react-router-dom";
import { C, PAGE_PATHS } from "../lib/tokens";
import { Reveal, Sec } from "../components/ui";

const SECTIONS = [
  {
    title: "What can move",
    body: "[VERIFY] The categories of information a partner organisation may send to activeX, and the categories activeX may report back. The intention is that only information relevant to exercise delivery moves.",
  },
  {
    title: "In which direction",
    body: "[VERIFY] Precautions and suitability travel from the responsible clinician toward delivery. Adherence and relevant observations travel back. Confirm this direction before publication.",
  },
  {
    title: "On what basis",
    body: "[VERIFY] The lawful basis, how consent is collected, and what record is kept. Sharing is meant to happen only with the person's consent.",
  },
  {
    title: "Who sees it",
    body: "[VERIFY] Which roles at the partner organisation and at activeX can open a record.",
  },
  {
    title: "How a person withdraws",
    body: "[VERIFY] The withdrawal path, what delivery stops, and what is deleted or retained.",
  },
  {
    title: "Where it is stored",
    body: "",
  },
];

export function DataConsentPage() {
  return (
    <Sec className="sec-page-hero sec-legal">
      <Reveal>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <h1
            className="page-title"
            style={{
              fontWeight: 800,
              color: C.navy,
              marginBottom: 10,
            }}
          >
            Data and consent
          </h1>
          <p
            style={{
              fontSize: 14,
              color: C.textLight,
              marginBottom: 40,
            }}
          >
            [VERIFY] The sections still marked below need confirmation before publication.
          </p>
          <p
            style={{
              fontSize: 15,
              color: C.textMid,
              lineHeight: 1.7,
              marginBottom: 40,
            }}
          >
            activeX delivers individualised exercise within precautions set by
            the responsible clinician, and reports adherence and relevant
            observations back. Clinical decisions remain with the clinician.
            This page is where that information flow is supposed to be shown,
            not asserted.
          </p>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 32,
            }}
          >
            {SECTIONS.map((section) => (
              <section key={section.title}>
                <h2
                  style={{
                    fontSize: 20,
                    fontWeight: 800,
                    color: C.navy,
                    marginBottom: 12,
                  }}
                >
                  {section.title}
                </h2>
                <div
                  style={{
                    fontSize: 15,
                    color: C.textMid,
                    lineHeight: 1.75,
                  }}
                  className="legal-prose"
                >
                  {section.title === "Where it is stored" ? (
                    <p>
                      Health related data is stored on the activeX server, with
                      security protocols in place. For the general public, see
                      the{" "}
                      <Link to={PAGE_PATHS.privacy} style={{ color: C.purple }}>
                        Privacy Policy
                      </Link>
                      .
                    </p>
                  ) : (
                    <p>{section.body}</p>
                  )}
                </div>
              </section>
            ))}
          </div>
        </div>
      </Reveal>
    </Sec>
  );
}
