import { useState, type FormEvent } from "react";
import { C, FONT } from "../lib/tokens";
import { CTA, Reveal, Sec } from "../components/ui";
import { trackLead } from "../lib/metaPixel";

type Path = "clinical" | "member";

const inputStyle = {
  width: "100%",
  padding: "12px 16px",
  borderRadius: 10,
  border: `1px solid ${C.border}`,
  fontSize: 16,
  fontFamily: FONT,
  outline: "none",
  boxSizing: "border-box" as const,
};

export function ContactPage() {
  const [path, setPath] = useState<Path>("clinical");
  const [sent, setSent] = useState<Path | null>(null);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    trackLead(path === "clinical" ? "Clinical enquiry" : "Member support");
    setSent(path);
  };

  return (
    <Sec className="sec-page-hero">
      <Reveal>
        <h1 className="page-title" style={{ color: C.navy, marginTop: 0 }}>
          Contact
        </h1>
        <p className="page-lede">
          Clinical organisations and members use different paths. Pick the one
          that matches why you are writing.
        </p>
      </Reveal>
      <div className="contact-paths" role="tablist" aria-label="Contact path">
        <button
          type="button"
          role="tab"
          aria-selected={path === "clinical"}
          className={path === "clinical" ? "is-active" : undefined}
          onClick={() => {
            setPath("clinical");
            setSent(null);
          }}
        >
          Clinical enquiry
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={path === "member"}
          className={path === "member" ? "is-active" : undefined}
          onClick={() => {
            setPath("member");
            setSent(null);
          }}
        >
          Member support
        </button>
      </div>

      <form className="contact-form apply-form" onSubmit={onSubmit}>
        {path === "clinical" ? (
          <p className="page-lede b2b-lede">
            For clinics, hospitals, and medical tourism operators asking about
            exercise delivery. This is not a member support ticket.
          </p>
        ) : (
          <p className="page-lede b2b-lede">
            For app access, membership, coaching, and shop orders.
          </p>
        )}
        <label className="paper-label" htmlFor="name">
          Name
        </label>
        <input id="name" name="name" required style={inputStyle} />
        <label className="paper-label" htmlFor="email">
          Email
        </label>
        <input id="email" name="email" type="email" required style={inputStyle} />
        {path === "clinical" && (
          <>
            <label className="paper-label" htmlFor="organisation">
              Organisation
            </label>
            <input id="organisation" name="organisation" required style={inputStyle} />
          </>
        )}
        <label className="paper-label" htmlFor="message">
          Message
        </label>
        <textarea id="message" name="message" required rows={5} style={inputStyle} />
        {sent === path ? (
          <p className="paper-success" role="status">
            {path === "clinical"
              ? "Enquiry noted. We will reply to the email you entered."
              : "Message noted. Member support will reply to the email you entered."}
          </p>
        ) : (
          <CTA type="submit" style={{ width: "100%" }}>
            {path === "clinical" ? "Send clinical enquiry" : "Send to member support"}
          </CTA>
        )}
      </form>

      <p className="page-lede" style={{ marginTop: 28 }}>
        Email <a href="mailto:info@activex.fit">info@activex.fit</a>
        {" · "}
        <a href="https://wa.me/971552489789">WhatsApp +971 55 248 9789</a>
        {" · "}
        Dubai, UAE
      </p>
    </Sec>
  );
}
