import { Sec } from "../components/ui";

const sections = [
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
    body: "activeX LLC FZ is a company in the Dubai free zone. [VERIFY] Where any health-adjacent data is stored, whether it is transferred outside the UAE, and how UAE federal health data law applies. Do not treat this page as that legal position.",
  },
];

export function DataConsentPage() {
  return (
    <Sec className="sec-page-hero">
      <p className="verify-note">
        [VERIFY] This entire page needs legal review before it is published.
      </p>
      <h1 className="page-title">Data and consent</h1>
      <p className="page-lede b2b-lede">
        activeX delivers individualised exercise within precautions set by the
        responsible clinician, and reports adherence and relevant observations
        back. Clinical decisions remain with the clinician. This page is where
        that information flow is supposed to be shown, not asserted.
      </p>
      {sections.map((section) => (
        <section key={section.title} className="consent-section">
          <h2>{section.title}</h2>
          <p>{section.body}</p>
        </section>
      ))}
    </Sec>
  );
}
