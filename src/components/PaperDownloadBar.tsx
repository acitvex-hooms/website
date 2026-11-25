import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { homeContent } from "../content/home";
import { PaperCapture } from "./PaperCapture";

const PATHS = new Set([
  "/",
  "/for-clinics",
  "/for-hospitals",
  "/for-medical-tourism",
]);

export function PaperDownloadBar() {
  const { pathname } = useLocation();
  const enabled = PATHS.has(pathname);
  const [passed, setPassed] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    setPassed(false);
  }, [pathname]);

  useEffect(() => {
    if (!enabled) return;
    const onScroll = () => {
      const gate = document.getElementById("b2b-gate");
      if (!gate) return;
      setPassed(gate.getBoundingClientRect().bottom < 80);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [enabled, pathname]);

  if (!enabled || !passed || dismissed) return null;

  return (
    <aside className="paper-bar" aria-label="Download the proposal">
      <div className="paper-bar-inner">
        <p>The proposal is the shortest way to read the argument.</p>
        <PaperCapture
          compact
          button={homeContent.paper.button}
          success={homeContent.paper.success}
        />
        <button type="button" className="paper-bar-dismiss" onClick={() => setDismissed(true)}>
          Dismiss
        </button>
      </div>
    </aside>
  );
}
