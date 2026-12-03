import { useEffect } from "react";
import { Sec } from "../components/ui";
import { trackB2bEvent } from "../lib/analytics";

const CLINICAL_CALENDLY = "https://calendly.com/activex-info/30min";
const BOOKING_URL =
  (import.meta.env.VITE_BOOKING_EMBED_URL as string | undefined)?.trim() ||
  CLINICAL_CALENDLY;

export function BookPage() {
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      const data = event.data as { event?: string } | null;
      if (data && data.event === "calendly.event_scheduled") {
        trackB2bEvent("call_booked");
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <Sec className="sec-page-hero">
      <h1 className="page-title">Book a 30 minute call</h1>
      <p className="page-lede b2b-lede">
        A working conversation about how exercise delivery would sit next to
        your organisation. It is not a clinical consultation.
      </p>
      {BOOKING_URL ? (
        <iframe
          className="book-frame"
          src={BOOKING_URL}
          title="Book a 30 minute call"
        />
      ) : (
        <p className="verify-note">
          Set VITE_BOOKING_EMBED_URL to the clinical calendar embed URL. This
          page does not use the consumer coaching calendar.
        </p>
      )}
    </Sec>
  );
}
