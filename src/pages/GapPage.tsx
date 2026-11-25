import { PaperCapture } from "../components/PaperCapture";
import { Reveal, Sec } from "../components/ui";
import { gapContent as copy } from "../content/gap";

export function GapPage() {
  return (
    <>
      <Sec className="sec-page-hero">
        <Reveal>
          <p className="b2b-kicker b2b-kicker-dark">{copy.eyebrow}</p>
          <h1 className="page-title">{copy.title}</h1>
          <p className="page-lede b2b-lede">{copy.author}</p>
        </Reveal>
      </Sec>

      <Sec id="b2b-gate">
        <div className="gap-reading">
          {copy.spine.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <p className="verify-note">{copy.note}</p>
      </Sec>

      <Sec bg="#F9F9FA">
        <PaperCapture button={copy.button} success={copy.success} />
      </Sec>
    </>
  );
}
