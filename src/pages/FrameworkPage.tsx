import { Link } from "react-router-dom";
import { ScopeBoundary } from "../components/ScopeBoundary";
import { Reveal, Sec } from "../components/ui";
import { frameworkContent as copy } from "../content/framework";

export function FrameworkPage() {
  return (
    <>
      <Sec className="sec-page-hero">
        <Reveal>
          <p className="b2b-kicker b2b-kicker-dark">{copy.eyebrow}</p>
          <h1 className="page-title">{copy.title}</h1>
          <p className="page-lede b2b-lede">{copy.lede}</p>
        </Reveal>
      </Sec>

      <Sec bg="#F9F9FA">
        <ul className="what-list">
          {copy.principles.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </Sec>

      <Sec>
        <div className="segment-band">
          {copy.iq.map((item) => (
            <article key={item.name} className="segment-card">
              <h2>{item.name}</h2>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </Sec>

      <Sec bg="#F9F9FA" id="b2b-gate">
        <Reveal>
          <h2 className="section-title">{copy.procedure.title}</h2>
        </Reveal>
        <ol className="gap-panels">
          {copy.procedure.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ol>
        <p>
          <Link to={copy.paperLink.to} className="b2b-text-link b2b-text-link-dark">
            {copy.paperLink.label}
          </Link>
        </p>
      </Sec>

      <Sec>
        <ScopeBoundary />
      </Sec>
    </>
  );
}
