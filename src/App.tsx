import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { GoogleTags } from "./components/GoogleTags";
import { MetaPixel } from "./components/MetaPixel";
import { Seo } from "./components/Seo";
import { Footer, Nav } from "./components/Layout";
import { PaperDownloadBar } from "./components/PaperDownloadBar";
import { CHALLENGES, isChallengeLandingPath } from "./lib/challenges";
import { C, FONT, PAGE_PATHS, isPrivateCoachingPath } from "./lib/tokens";
import { BookPage } from "./pages/BookPage";
import { FrameworkPage } from "./pages/FrameworkPage";
import { GapPage } from "./pages/GapPage";
import { PilotApplyPage } from "./pages/PilotApplyPage";
import { PilotPage } from "./pages/PilotPage";
import { PlaceholderPage } from "./pages/PlaceholderPage";
import { SegmentPage } from "./pages/SegmentPage";
import { segments } from "./content/segments";
import { ChallengeLandingPage } from "./pages/ChallengeLandingPage";
import { PrivateCoachingPage } from "./pages/PrivateCoachingPage";
import { PrivateCoachingWelcomePage } from "./pages/PrivateCoachingWelcomePage";
import { AboutPage } from "./pages/AboutPage";
import { DataConsentPage } from "./pages/DataConsentPage";
import { ApplyPage } from "./pages/ApplyPage";
import { BlogPage } from "./pages/BlogPage";
import { BlogPostPage } from "./pages/BlogPostPage";
import { HoomanPage } from "./pages/HoomanPage";
import { HoomsPage } from "./pages/HoomsPage";
import { CoachesPage } from "./pages/CoachesPage";
import { CoachingPage } from "./pages/CoachingPage";
import { ContactPage } from "./pages/ContactPage";
import { B2bHomePage } from "./pages/B2bHomePage";
import { HomePage } from "./pages/HomePage";
import { IQPage } from "./pages/IQPage";
import { PricingPage } from "./pages/PricingPage";
import { ProgramsPage } from "./pages/ProgramsPage";
import { ResultsPage } from "./pages/ResultsPage";
import { ShopPage } from "./pages/ShopPage";
import { VideoConsultPage } from "./pages/VideoConsultPage";
import { ChallengeWelcomePage } from "./pages/ChallengeWelcomePage";
import { WelcomePage } from "./pages/WelcomePage";
import { PrivacyPage } from "./pages/PrivacyPage";
import { TermsPage } from "./pages/TermsPage";
import { RefundPage } from "./pages/RefundPage";
import { Founding50Page } from "./pages/Founding50Page";

function RedirectTo({ to }: { to: string }) {
  const location = useLocation();
  return (
    <Navigate
      to={{ pathname: to, search: location.search, hash: location.hash }}
      replace
    />
  );
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  useEffect(() => {
    // Instant jump — smooth scroll leaves the new page mid-viewport
    // when navigating from a deep scroll position.
    if (hash) {
      const id = decodeURIComponent(hash.replace(/^#/, ""));
      const el = id ? document.getElementById(id) : null;
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [pathname, hash]);

  return null;
}

function SiteShell() {
  const location = useLocation();
  const isPrivateLanding = isPrivateCoachingPath(location.pathname);
  const isChallengeLanding = isChallengeLandingPath(location.pathname);
  const isHoomanLanding = location.pathname === PAGE_PATHS.hooman;
  const isDarkCampaign = isPrivateLanding || isChallengeLanding;

  useEffect(() => {
    document.body.classList.toggle("pc-body", isPrivateLanding);
    document.body.classList.toggle("ch-body", isChallengeLanding);
    document.body.classList.toggle("hm-body", isHoomanLanding);
    return () => {
      document.body.classList.remove("pc-body");
      document.body.classList.remove("ch-body");
      document.body.classList.remove("hm-body");
    };
  }, [isPrivateLanding, isChallengeLanding, isHoomanLanding]);

  return (
    <div
      style={{
        fontFamily: FONT,
        color: isPrivateLanding
          ? "#f4efe4"
          : isChallengeLanding
            ? "#f6f3ff"
            : C.text,
        background: isDarkCampaign
          ? isChallengeLanding
            ? "#07050c"
            : "#0a0a0a"
          : C.white,
        minHeight: "100vh",
      }}
    >
      <Seo />
      <GoogleTags />
      <MetaPixel />
      <ScrollToTop />
      <Nav />
      <Routes>
        <Route path="/" element={<B2bHomePage />} />
        <Route path="/app" element={<HomePage />} />
        <Route path="/app/iq-framework" element={<IQPage />} />
        <Route path="/iq-framework" element={<RedirectTo to="/app/iq-framework" />} />
        <Route path="/app/programs" element={<ProgramsPage />} />
        <Route path="/app/pricing" element={<PricingPage />} />
        <Route path="/programs" element={<RedirectTo to="/app/programs" />} />
        <Route path="/pricing" element={<RedirectTo to="/app/pricing" />} />
        <Route path="/coaching" element={<CoachingPage />} />
        <Route path="/coaches" element={<CoachesPage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
        <Route path="/apply" element={<ApplyPage />} />
        <Route path="/video-consult" element={<VideoConsultPage />} />
        <Route path="/welcome" element={<WelcomePage />} />
        <Route path="/welcome-challenge" element={<ChallengeWelcomePage />} />
        <Route path="/private-coaching" element={<PrivateCoachingPage />} />
        <Route
          path="/private-coaching/welcome"
          element={<PrivateCoachingWelcomePage />}
        />
        {Object.values(CHALLENGES).map((challenge) => (
          <Route
            key={challenge.slug}
            path={challenge.path}
            element={<ChallengeLandingPage slug={challenge.slug} />}
          />
        ))}
        {Object.values(CHALLENGES).flatMap((challenge) =>
          challenge.aliases.map((alias) => (
            <Route
              key={alias}
              path={alias}
              element={<Navigate to={challenge.path} replace />}
            />
          )),
        )}
        <Route path="/challenge/:slug" element={<ChallengeLandingPage />} />
        <Route path="/about/ana" element={<AboutPage />} />
        <Route path="/about" element={<RedirectTo to="/about/ana" />} />
        <Route path="/about/hooms" element={<HoomsPage />} />
        <Route path="/hooman" element={<HoomanPage />} />
        <Route path="/app/results" element={<ResultsPage />} />
        <Route path="/results" element={<RedirectTo to="/app/results" />} />
        <Route
          path="/for-clinics"
          element={<SegmentPage segment={segments.clinics} />}
        />
        <Route
          path="/for-hospitals"
          element={<SegmentPage segment={segments.hospitals} />}
        />
        <Route
          path="/for-medical-tourism"
          element={<SegmentPage segment={segments.tourism} />}
        />
        <Route path="/framework" element={<FrameworkPage />} />
        <Route path="/the-gap" element={<GapPage />} />
        <Route path="/protocol" element={<PilotPage />} />
        <Route path="/protocol/apply" element={<PilotApplyPage />} />
        <Route path="/pilot" element={<RedirectTo to="/protocol" />} />
        <Route path="/pilot/apply" element={<RedirectTo to="/protocol/apply" />} />
        <Route path="/book" element={<BookPage />} />
        <Route
          path="/for-professionals"
          element={<PlaceholderPage title="For professionals" />}
        />
        <Route path="/data-and-consent" element={<DataConsentPage />} />
        <Route
          path="/about/hooman"
          element={<Navigate to="/about/hooms" replace />}
        />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/refund" element={<RefundPage />} />
        <Route path="/founding-50" element={<Founding50Page />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <PaperDownloadBar />
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <SiteShell />
      </MotionConfig>
    </BrowserRouter>
  );
}
