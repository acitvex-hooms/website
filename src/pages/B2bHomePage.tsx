import { Link } from "react-router-dom";
import { FaqAccordion } from "../components/FaqAccordion";
import { PaperCapture } from "../components/PaperCapture";
import { ScopeBoundary } from "../components/ScopeBoundary";
import { CTA, Phone, Reveal, Sec } from "../components/ui";
import { homeContent } from "../content/home";

const copy = homeContent;

export function B2bHomePage() {
  return (
    <>
      <Sec id="section-hero" className="b2b-hero sec-page-hero">
        <Reveal>
          <p className="b2b-kicker">activeX for clinical organisations</p>
          <h1 className="page-title b2b-hero-title">{copy.hero.headline}</h1>
          <p className="page-lede b2b-hero-lede">{copy.hero.subhead}</p>
          <div className="cta-row b2b-hero-actions">
            <CTA to={copy.hero.primaryCta.to}>{copy.hero.primaryCta.label}</CTA>
            <Link to={copy.hero.secondaryCta.to} className="b2b-text-link">
              {copy.hero.secondaryCta.label}
            </Link>
          </div>
        </Reveal>
      </Sec>

      <Sec id="section-segments" bg="#F9F9FA">
        <Reveal>
          <p className="b2b-kicker b2b-kicker-dark">{copy.segments.kicker}</p>
          <h2 className="section-title">{copy.segments.title}</h2>
        </Reveal>
        <div className="segment-band">
          {copy.segments.items.map((item) => (
            <Link key={item.to} to={item.to} className="segment-card">
              <h3>{item.title}</h3>
              <p>{item.problem}</p>
              <span>Read this path</span>
            </Link>
          ))}
        </div>
      </Sec>

      <Sec id="section-gap">
        <Reveal>
          <h2 className="section-title">{copy.gap.title}</h2>
          <p className="page-lede b2b-lede">{copy.gap.lede}</p>
        </Reveal>
        <ol className="gap-panels">
          {copy.gap.panels.map((panel) => (
            <li key={panel}>{panel}</li>
          ))}
        </ol>
        <Link to={copy.gap.link.to} className="b2b-text-link b2b-text-link-dark">
          {copy.gap.link.label}
        </Link>
      </Sec>

      <Sec id="section-what" bg="#F9F9FA">
        <Reveal>
          <h2 className="section-title">{copy.what.title}</h2>
        </Reveal>
        <ul className="what-list">
          {copy.what.statements.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <Link to={copy.what.link.to} className="b2b-text-link b2b-text-link-dark">
          {copy.what.link.label}
        </Link>
      </Sec>

      <Sec id="section-boundary">
        <ScopeBoundary />
      </Sec>

      <Sec id="section-platform" bg="#F9F9FA">
        <Reveal>
          <h2 className="section-title">{copy.platform.title}</h2>
          <p className="page-lede b2b-lede">{copy.platform.lede}</p>
        </Reveal>
        <div className="b2b-screens">
          {copy.platform.screens.map((screen) => (
            <figure key={screen.label} className="b2b-screen">
              <Phone imageSrc={screen.src} imageAlt={screen.alt} />
              <figcaption>{screen.label}</figcaption>
            </figure>
          ))}
        </div>
      </Sec>

      <Sec id="section-measurement">
        <Reveal>
          <h2 className="section-title">{copy.measurement.title}</h2>
          <p className="page-lede b2b-lede">{copy.measurement.lede}</p>
        </Reveal>
        <ul className="measure-list">
          {copy.measurement.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Sec>

      <Sec id="section-practitioners" bg="#F9F9FA">
        <Reveal>
          <h2 className="section-title">{copy.practitioners.title}</h2>
          <p className="verify-note">{copy.practitioners.note}</p>
        </Reveal>
        <div className="practitioner-grid">
          {copy.practitioners.people.map((person) => (
            <Link key={person.name} to={person.to} className="practitioner-card">
              <img src={person.image} alt={person.alt} />
              <h3>{person.name}</h3>
              <p>{person.text}</p>
            </Link>
          ))}
        </div>
      </Sec>

      <Sec id="section-paper">
        <div className="paper-block">
          <div className="paper-cover" aria-hidden>
            <span>Proposal</span>
            <strong>The Gap</strong>
          </div>
          <div>
            <p className="verify-note">{copy.paper.coverNote}</p>
            <PaperCapture
              title={copy.paper.title}
              description={copy.paper.description}
              button={copy.paper.button}
              success={copy.paper.success}
            />
          </div>
        </div>
      </Sec>

      <Sec id="section-pilot" bg="#F9F9FA">
        <Reveal>
          <h2 className="section-title">{copy.pilot.title}</h2>
          <p className="page-lede b2b-lede">{copy.pilot.lede}</p>
        </Reveal>
        <ul className="what-list">
          {copy.pilot.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <Link to={copy.pilot.link.to} className="b2b-text-link b2b-text-link-dark">
          {copy.pilot.link.label}
        </Link>
      </Sec>

      <Sec id="section-faq">
        <FaqAccordion title={copy.faq.title} items={[...copy.faq.items]} />
      </Sec>

      <Sec id="section-close" className="b2b-close">
        <Reveal>
          <h2 className="section-title">{copy.close.title}</h2>
          <p className="page-lede b2b-lede">{copy.close.lede}</p>
          <div className="cta-row">
            <CTA to={copy.close.primaryCta.to}>{copy.close.primaryCta.label}</CTA>
            <Link to={copy.close.secondaryCta.to} className="b2b-text-link b2b-text-link-dark">
              {copy.close.secondaryCta.label}
            </Link>
          </div>
        </Reveal>
      </Sec>
    </>
  );
}
