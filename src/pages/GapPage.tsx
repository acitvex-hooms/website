import { PaperCapture } from "../components/PaperCapture";
import { Reveal, Sec } from "../components/ui";
import { gapContent as copy } from "../content/gap";

export function GapPage() {
  return (
    <>
      <Sec className="b2b-hero sec-page-hero">
        <Reveal>
          <p className="b2b-kicker">{copy.eyebrow}</p>
          <h1 className="page-title b2b-hero-title">{copy.title}</h1>
          <p className="page-lede b2b-hero-lede">{copy.author}</p>
        </Reveal>
      </Sec>

      <Sec id="b2b-gate">
        <div className="gap-reading">
          {copy.spine.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <h2 className="section-title">{copy.gratitudeTitle}</h2>
        <div className="gap-reading">
          {copy.gratitude.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Sec>

      <Sec bg="#F9F9FA">
        <PaperCapture button={copy.button} success={copy.success} />
      </Sec>
    </>
  );
}
