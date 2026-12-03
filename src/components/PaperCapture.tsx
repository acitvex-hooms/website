import { useState, type FormEvent } from "react";
import { useLocation } from "react-router-dom";
import { trackB2bEvent } from "../lib/analytics";
import { leadSource, postLead } from "../lib/leads";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type PaperCaptureProps = {
  title?: string;
  description?: string;
  button: string;
  success: string;
  compact?: boolean;
  onRecorded?: () => void;
};

export function PaperCapture({
  title,
  description,
  button,
  success,
  compact = false,
  onRecorded,
}: PaperCaptureProps) {
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [pending, setPending] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!EMAIL.test(email.trim())) {
      setError("Enter a valid email address.");
      return;
    }
    setError("");
    setPending(true);
    try {
      await postLead({
        email: email.trim(),
        source: leadSource(location.search),
        intent: "paper",
      });
      setDone(true);
      trackB2bEvent("paper_download", {
        source: leadSource(location.search),
      });
      onRecorded?.();
    } catch {
      setError("The paper could not be sent. Email info@activex.fit and we will send it.");
    } finally {
      setPending(false);
    }
  }

  if (done) {
    return <p className={compact ? "paper-success" : "paper-success"}>{success}</p>;
  }

  return (
    <form className={compact ? "paper-form is-compact" : "paper-form"} onSubmit={onSubmit}>
      {title && <h2 className="section-title">{title}</h2>}
      {description && <p className="page-lede paper-lede">{description}</p>}
      <label className="paper-label" htmlFor={compact ? "paper-email-bar" : "paper-email"}>
        Work email
      </label>
      <div className="paper-row">
        <input
          id={compact ? "paper-email-bar" : "paper-email"}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          value={email}
          onChange={(ev) => setEmail(ev.target.value)}
          placeholder="name@organisation.com"
        />
        <button type="submit" className="cta-btn paper-submit" disabled={pending}>
          {pending ? "Sending" : button}
        </button>
      </div>
      {error && <p className="paper-error">{error}</p>}
    </form>
  );
}
