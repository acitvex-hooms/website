import { CTA, Reveal, Sec } from "../components/ui";
import { pilotContent as copy } from "../content/pilot";

export function PilotPage() {
  return (
    <>
      <Sec className="b2b-hero sec-page-hero">
        <Reveal>
          <p className="b2b-kicker">{copy.eyebrow}</p>
          <h1 className="page-title b2b-hero-title">{copy.title}</h1>
          <p className="page-lede b2b-hero-lede">{copy.lede}</p>
        </Reveal>
      </Sec>

      <Sec id="b2b-gate">
        <h2 className="section-title">What a partner will receive</h2>
        <ul className="measure-list">
          {copy.willMeasure.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Sec>

      <Sec bg="#F9F9FA">
        <h2 className="section-title">{copy.runsTitle}</h2>
        <ul className="what-list">
          {copy.open.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Sec>

      <Sec className="b2b-close">
        <div className="cta-row">
          <CTA to={copy.cta.to}>{copy.cta.label}</CTA>
        </div>
      </Sec>
    </>
  );
}
