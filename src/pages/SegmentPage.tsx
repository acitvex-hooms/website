import { FaqAccordion } from "../components/FaqAccordion";
import { ScopeBoundary } from "../components/ScopeBoundary";
import { CTA, Reveal, Sec } from "../components/ui";
import { type SegmentCopy } from "../content/segments";

export function SegmentPage({ segment }: { segment: SegmentCopy }) {
  return (
    <>
      <Sec className="b2b-hero sec-page-hero">
        <Reveal>
          <p className="b2b-kicker">{segment.eyebrow}</p>
          <h1 className="page-title b2b-hero-title">{segment.title}</h1>
          <p className="page-lede b2b-hero-lede">{segment.lede}</p>
        </Reveal>
      </Sec>

      <Sec bg="#F9F9FA">
        <div className="segment-band segment-proofs">
          {segment.proofs.map((proof) => (
            <article key={proof.title} className="segment-card">
              <h2>{proof.title}</h2>
              <p>{proof.text}</p>
            </article>
          ))}
        </div>
      </Sec>

      <Sec id="b2b-gate">
        <ScopeBoundary />
      </Sec>

      <Sec bg="#F9F9FA">
        <Reveal>
          <h2 className="section-title">{segment.engagementTitle}</h2>
        </Reveal>
        <ul className="what-list">
          {segment.engagement.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </Sec>

      <Sec>
        <FaqAccordion title="Questions on this path" items={segment.faq} />
      </Sec>

      <Sec className="b2b-close">
        <div className="cta-row">
          <CTA to={segment.cta.to}>{segment.cta.label}</CTA>
        </div>
      </Sec>
    </>
  );
}
