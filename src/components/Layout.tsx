import { useEffect, useState, type CSSProperties } from "react";
import { Link, useLocation } from "react-router-dom";
import { getChallengeFromPath } from "../lib/challenges";
import { C, PAGE_PATHS, RADIUS, SHADOW, isPrivateCoachingPath, type PageKey } from "../lib/tokens";
import { CTA } from "./ui";

const FOR_LINKS = [
  { to: PAGE_PATHS.forClinics, l: "Longevity clinics" },
  { to: PAGE_PATHS.forHospitals, l: "Hospitals" },
  { to: PAGE_PATHS.forTourism, l: "Medical tourism" },
];

const PRIMARY_LINKS = [
  { to: PAGE_PATHS.framework, l: "Framework" },
  { to: PAGE_PATHS.theGap, l: "The Gap" },
  { to: PAGE_PATHS.pilot, l: "Protocol" },
];

const ABOUT_LINKS = [
  { to: PAGE_PATHS.about, l: "About Ana" },
  { to: PAGE_PATHS.hooms, l: "About Hooms" },
];

const INDIVIDUAL_LINKS = [
  { to: PAGE_PATHS.programs, l: "Programs" },
  { to: PAGE_PATHS.pricing, l: "Pricing" },
  { to: PAGE_PATHS.coaching, l: "Coaching" },
  { to: PAGE_PATHS.results, l: "Results" },
  { to: PAGE_PATHS.shop, l: "Shop" },
  { to: PAGE_PATHS.blog, l: "Blog" },
];

function isIndividualPath(pathname: string) {
  return (
    pathname === PAGE_PATHS.app ||
    pathname.startsWith(`${PAGE_PATHS.app}/`) ||
    pathname === PAGE_PATHS.coaching ||
    pathname === PAGE_PATHS.shop ||
    pathname === PAGE_PATHS.blog ||
    pathname.startsWith(`${PAGE_PATHS.blog}/`)
  );
}

function individualLinkActive(pathname: string, to: string) {
  if (to === PAGE_PATHS.blog) {
    return pathname === to || pathname.startsWith(`${to}/`);
  }
  return pathname === to;
}

function linkIsActive(pathname: string, to: string) {
  if (to === PAGE_PATHS.pilot) {
    return pathname === to || pathname.startsWith(`${to}/`);
  }
  return pathname === to;
}

function NavMenu({
  id,
  label,
  active,
  open,
  onToggle,
  items,
  pathname,
  linkStyle,
}: {
  id: string;
  label: string;
  active: boolean;
  open: boolean;
  onToggle: () => void;
  items: { to: string; l: string }[];
  pathname: string;
  linkStyle: (active: boolean) => CSSProperties;
}) {
  return (
    <div data-nav-menu={id} style={{ position: "relative" }}>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onToggle();
        }}
        style={{
          ...linkStyle(active),
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
        }}
        aria-expanded={open}
        aria-haspopup="menu"
      >
        {label}
        <span style={{ fontSize: 14, lineHeight: 1, opacity: 0.8 }}>▾</span>
      </button>
      {open && (
        <div
          role="menu"
          style={{
            position: "absolute",
            top: "calc(100% + 14px)",
            left: "50%",
            transform: "translateX(-50%)",
            minWidth: 200,
            background: C.white,
            border: `1px solid ${C.border}`,
            borderRadius: RADIUS.md,
            boxShadow: SHADOW.nav,
            padding: "8px 0",
            zIndex: 120,
          }}
        >
          {items.map((item) => {
            const itemActive = linkIsActive(pathname, item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                role="menuitem"
                style={{
                  display: "block",
                  padding: "10px 16px",
                  color: itemActive ? C.purple : C.navy,
                  textDecoration: "none",
                  fontSize: 14,
                  fontWeight: itemActive ? 600 : 500,
                  whiteSpace: "nowrap",
                }}
              >
                {item.l}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

function MobileMenu({
  label,
  active,
  open,
  onToggle,
  items,
  pathname,
}: {
  label: string;
  active: boolean;
  open: boolean;
  onToggle: () => void;
  items: { to: string; l: string }[];
  pathname: string;
}) {
  return (
    <div data-nav-menu={label} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onToggle();
        }}
        aria-expanded={open}
        aria-haspopup="menu"
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          gap: 8,
          color: active ? C.purple : C.navy,
          fontSize: 16,
          fontWeight: active ? 700 : 500,
          background: "none",
          border: "none",
          padding: "12px 0",
          minHeight: 44,
          fontFamily: "inherit",
          cursor: "pointer",
          textAlign: "left",
        }}
      >
        {label}
        <span
          aria-hidden
          style={{
            fontSize: 12,
            opacity: 0.75,
            transform: open ? "rotate(180deg)" : "none",
            transition: "transform 0.2s ease",
            lineHeight: 1,
          }}
        >
          ▾
        </span>
      </button>
      {open &&
        items.map((item) => {
          const itemActive = linkIsActive(pathname, item.to);
          return (
            <Link
              key={item.to}
              to={item.to}
              style={{
                color: itemActive ? C.purple : C.navy,
                textDecoration: "none",
                fontSize: 15,
                fontWeight: itemActive ? 700 : 500,
                padding: "10px 0 10px 12px",
                minHeight: 44,
                display: "flex",
                alignItems: "center",
              }}
            >
              {item.l}
            </Link>
          );
        })}
    </div>
  );
}

type OpenMenu = "for" | "about" | null;

export function Nav() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const forActive = FOR_LINKS.some((item) =>
    linkIsActive(location.pathname, item.to),
  );
  const aboutActive = ABOUT_LINKS.some((item) =>
    linkIsActive(location.pathname, item.to),
  );
  const isHoomanLanding = location.pathname === PAGE_PATHS.hooman;
  const onIndividual = isIndividualPath(location.pathname);
  const isPrivateLanding = isPrivateCoachingPath(location.pathname);
  const challenge = getChallengeFromPath(location.pathname);
  const isChallengeLanding = Boolean(challenge);
  const isDarkCampaign = isPrivateLanding || isChallengeLanding;

  useEffect(() => {
    setMenuOpen(false);
    setOpenMenu(null);
  }, [location.pathname]);

  useEffect(() => {
    document.body.classList.toggle("nav-open", menuOpen);
    return () => document.body.classList.remove("nav-open");
  }, [menuOpen]);

  useEffect(() => {
    if (!openMenu) return;
    const onDoc = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (target?.closest?.("[data-nav-menu]")) return;
      setOpenMenu(null);
    };
    document.addEventListener("click", onDoc);
    return () => document.removeEventListener("click", onDoc);
  }, [openMenu]);

  // Sticky nav sits above the hero in document flow (not overlaid), so always
  // use solid treatment — transparent + white logo reads as a blank white bar.
  const navBg = "rgba(255,255,255,0.97)";
  const navColor = C.navy;

  const linkStyle = (active: boolean): CSSProperties => ({
    color: active ? C.purple : navColor,
    textDecoration: "none",
    fontSize: 14,
    fontWeight: active ? 600 : 500,
    transition: "color var(--duration-ui)",
    opacity: 0.85,
    cursor: "pointer",
    background: "none",
    border: "none",
    fontFamily: "inherit",
    padding: 0,
  });

  return (
    <>
      <nav
        className={
          isPrivateLanding
            ? "site-nav pc-nav"
            : isChallengeLanding
              ? "site-nav ch-nav"
              : isHoomanLanding
                ? "site-nav hm-nav"
                : "site-nav"
        }
        style={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          padding: "0 24px",
          height: 76,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: isDarkCampaign
            ? isChallengeLanding
              ? "#07050c"
              : "#0a0a0a"
            : navBg,
          backdropFilter: isDarkCampaign ? "none" : "blur(var(--nav-blur))",
          WebkitBackdropFilter: isDarkCampaign ? "none" : "blur(var(--nav-blur))",
          borderBottom: isPrivateLanding
            ? "1px solid rgba(201, 169, 98, 0.18)"
            : isChallengeLanding
              ? "1px solid rgba(120, 40, 255, 0.28)"
              : `1px solid ${C.border}`,
          transition: "background var(--duration-ui), border-color var(--duration-ui)",
        }}
      >
        {isHoomanLanding ? (
          <img
            className="nav-logo-img"
            src="/images/logo-black.png"
            alt="activeX"
            style={{
              height: 56,
              width: "auto",
              display: "block",
              borderRadius: RADIUS.sm,
            }}
          />
        ) : (
        <Link
          to={isDarkCampaign ? location.pathname : PAGE_PATHS.home}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 14,
            textDecoration: "none",
          }}
        >
          <img
            className="nav-logo-img"
            src={isDarkCampaign ? "/images/logo-white.png" : "/images/logo-black.png"}
            alt="activeX"
            style={{
              height: 56,
              width: "auto",
              display: "block",
              borderRadius: RADIUS.sm,
            }}
          />
          {isPrivateLanding && (
            <span className="pc-label">Private Client Services</span>
          )}
          {challenge && <span className="ch-label">{challenge.navLabel}</span>}
        </Link>
        )}

        <div
          className="nav-desktop"
          style={{
            gap: 18,
            alignItems: "center",
            display: isDarkCampaign || isHoomanLanding ? "none" : undefined,
          }}
        >
          {onIndividual ? (
            INDIVIDUAL_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                style={linkStyle(individualLinkActive(location.pathname, item.to))}
              >
                {item.l}
              </Link>
            ))
          ) : (
            <>
              <NavMenu
                id="for"
                label="For"
                active={forActive}
                open={openMenu === "for"}
                onToggle={() => setOpenMenu((m) => (m === "for" ? null : "for"))}
                items={FOR_LINKS}
                pathname={location.pathname}
                linkStyle={linkStyle}
              />
              {PRIMARY_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  style={linkStyle(linkIsActive(location.pathname, item.to))}
                >
                  {item.l}
                </Link>
              ))}
              <NavMenu
                id="about"
                label="About"
                active={aboutActive}
                open={openMenu === "about"}
                onToggle={() =>
                  setOpenMenu((m) => (m === "about" ? null : "about"))
                }
                items={ABOUT_LINKS}
                pathname={location.pathname}
                linkStyle={linkStyle}
              />
            </>
          )}
          <Link
            to={onIndividual ? PAGE_PATHS.home : PAGE_PATHS.app}
            className="nav-app-link"
          >
            {onIndividual ? "For clinics" : "For individuals"}
          </Link>
          <CTA
            to={onIndividual ? PAGE_PATHS.pricing : PAGE_PATHS.book}
            style={{ padding: "9px 22px", fontSize: 13 }}
          >
            {onIndividual ? "Start training" : "Book a call"}
          </CTA>
        </div>

        {!isDarkCampaign && !isHoomanLanding && (
        <button
          className="nav-burger"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() =>
            setMenuOpen((o) => {
              setOpenMenu(null);
              return !o;
            })
          }
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: 12,
            margin: -4,
            minWidth: 44,
            minHeight: 44,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            color: navColor,
          }}
        >
          <span
            style={{
              display: "block",
              width: 22,
              height: 2,
              background: "currentColor",
              marginBottom: 5,
            }}
          />
          <span
            style={{
              display: "block",
              width: 22,
              height: 2,
              background: "currentColor",
              marginBottom: 5,
            }}
          />
          <span
            style={{
              display: "block",
              width: 22,
              height: 2,
              background: "currentColor",
            }}
          />
        </button>
        )}
      </nav>

      {menuOpen && !isDarkCampaign && !isHoomanLanding && (
        <div
          className="nav-mobile-panel is-open"
          style={{
            position: "sticky",
            top: 64,
            zIndex: 99,
            background: C.white,
            borderBottom: `1px solid ${C.border}`,
            padding: "16px 24px 24px",
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          {onIndividual ? (
            INDIVIDUAL_LINKS.map((item) => {
              const active = individualLinkActive(location.pathname, item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  style={{
                    color: active ? C.purple : C.navy,
                    textDecoration: "none",
                    fontSize: 16,
                    fontWeight: active ? 700 : 500,
                    padding: "12px 0",
                    minHeight: 44,
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  {item.l}
                </Link>
              );
            })
          ) : (
            <>
              <MobileMenu
                label="For"
                active={forActive}
                open={openMenu === "for"}
                onToggle={() => setOpenMenu((m) => (m === "for" ? null : "for"))}
                items={FOR_LINKS}
                pathname={location.pathname}
              />
              {PRIMARY_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  style={{
                    color: linkIsActive(location.pathname, item.to)
                      ? C.purple
                      : C.navy,
                    textDecoration: "none",
                    fontSize: 16,
                    fontWeight: linkIsActive(location.pathname, item.to) ? 700 : 500,
                    padding: "12px 0",
                    minHeight: 44,
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  {item.l}
                </Link>
              ))}
              <MobileMenu
                label="About"
                active={aboutActive}
                open={openMenu === "about"}
                onToggle={() =>
                  setOpenMenu((m) => (m === "about" ? null : "about"))
                }
                items={ABOUT_LINKS}
                pathname={location.pathname}
              />
            </>
          )}
          <Link
            to={onIndividual ? PAGE_PATHS.home : PAGE_PATHS.app}
            className="nav-app-link nav-app-link-mobile"
          >
            {onIndividual ? "For clinics" : "For individuals"}
          </Link>
          <CTA
            to={onIndividual ? PAGE_PATHS.pricing : PAGE_PATHS.book}
            style={{ justifyContent: "center", width: "100%" }}
          >
            {onIndividual ? "Start training" : "Book a call"}
          </CTA>
        </div>
      )}
    </>
  );
}

export function Footer() {
  const location = useLocation();
  if (location.pathname === PAGE_PATHS.hooman) {
    return (
      <footer className="hm-footer">
        <img src="/images/logo-footer.png" alt="activeX" />
        <div>© 2026 activeX LLC FZ</div>
      </footer>
    );
  }

  if (getChallengeFromPath(location.pathname)) {
    return (
      <footer className="ch-footer">
        <img
          src="/images/logo-white.png"
          alt="activeX"
          style={{ height: 28, width: "auto", marginBottom: 14 }}
        />
        <div>
          © 2026 activeX LLC FZ ·{" "}
          <Link to={PAGE_PATHS.privacy}>Privacy</Link>
          {" · "}
          <Link to={PAGE_PATHS.terms}>Terms</Link>
        </div>
      </footer>
    );
  }

  if (isPrivateCoachingPath(location.pathname)) {
    return (
      <footer className="pc-footer">
        <img
          src="/images/logo-white.png"
          alt="activeX"
          style={{ height: 28, width: "auto", marginBottom: 14 }}
        />
        <div>
          © 2026 activeX LLC FZ ·{" "}
          <Link to={PAGE_PATHS.privacy}>Privacy</Link>
          {" · "}
          <Link to={PAGE_PATHS.terms}>Terms</Link>
        </div>
      </footer>
    );
  }

  const cols: { t: string; links: [string, PageKey][] }[] = [
    {
      t: "Product",
      links: [
        ["IQ Framework", "iq"],
        ["Programs", "programs"],
        ["Pricing", "pricing"],
        ["Coaching", "coaching"],
        ["Shop", "shop"],
        ["Blog", "blog"],
      ],
    },
    {
      t: "Company",
      links: [
        ["About Ana", "about"],
        ["About Hooms", "hooms"],
        ["Results", "results"],
        ["Contact", "contact"],
        ["The Gap", "theGap"],
        ["Protocol", "pilot"],
        ["For professionals", "forProfessionals"],
        ["For individuals", "app"],
      ],
    },
    {
      t: "Legal",
      links: [
        ["Privacy Policy", "privacy"],
        ["Terms of Service", "terms"],
        ["Refund Policy", "refund"],
        ["Data and consent", "dataConsent"],
      ],
    },
  ];

  return (
    <footer className="site-footer" style={{ background: C.navy, padding: "72px 24px 40px", color: "#fff" }}>
      <div
        className="footer-grid"
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 48,
        }}
      >
        <div className="footer-brand" style={{ minWidth: 240 }}>
          <img
            src="/images/logo-footer.png"
            alt="activeX"
            style={{
              height: 40,
              width: "auto",
            }}
          />
          <p
            style={{
              fontSize: 14,
              color: "rgba(255,255,255,0.55)",
              marginTop: 12,
              lineHeight: 1.7,
              maxWidth: 260,
            }}
          >
            Train with structure, not guesswork. The intelligent fitness
            operating system by Ana Coppola.
          </p>
          <div
            className="footer-social"
            style={{
              display: "flex",
              gap: 14,
              marginTop: 20,
              alignItems: "center",
            }}
          >
            {[
              {
                name: "Instagram",
                href: "https://www.instagram.com/_active_x_/",
                icon: (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.8" />
                    <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.8" />
                    <circle cx="17.4" cy="6.6" r="1.2" fill="currentColor" />
                  </svg>
                ),
              },
              {
                name: "YouTube",
                href: "https://www.youtube.com/@active_x_fitness",
                icon: (
                  <svg width="24" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M23.5 7.2a3 3 0 0 0-2.1-2.1C19.5 4.6 12 4.6 12 4.6s-7.5 0-9.4.5A3 3 0 0 0 .5 7.2 31.5 31.5 0 0 0 0 12a31.5 31.5 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.5 31.5 0 0 0 24 12a31.5 31.5 0 0 0-.5-4.8zM9.8 15.5v-7l6.3 3.5-6.3 3.5z" />
                  </svg>
                ),
              },
              {
                name: "TikTok",
                href: "https://www.tiktok.com/@_active_x_",
                icon: (
                  <svg width="20" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M19.6 7.8a6.7 6.7 0 0 1-3.9-1.3v7.3a5.9 5.9 0 1 1-5.9-5.9c.3 0 .6 0 .9.1v2.9a3 3 0 1 0 2.1 2.9V2.1h2.8a6.7 6.7 0 0 0 4 5.1v.6z" />
                  </svg>
                ),
              },
            ].map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.name}
                style={{
                  color: "#fff",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  border: "1px solid rgba(255,255,255,0.2)",
                  background: "rgba(255,255,255,0.06)",
                  textDecoration: "none",
                }}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
        <div className="footer-cols">
          {cols.map((col) => (
            <div key={col.t} className="footer-col" style={{ minWidth: 140 }}>
              <div
                className="footer-col-title"
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: 2,
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.4)",
                  marginBottom: 16,
                }}
              >
                {col.t}
              </div>
              {col.links.map(([l, k]) => (
                <Link
                  key={l}
                  to={PAGE_PATHS[k]}
                  style={{
                    display: "block",
                    color: "rgba(255,255,255,0.65)",
                    fontSize: 14,
                    textDecoration: "none",
                    marginBottom: 10,
                  }}
                >
                  {l}
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div
        className="footer-bottom"
        style={{
          maxWidth: "1200px",
          margin: "48px auto 0",
          paddingTop: 24,
          borderTop: "1px solid rgba(255,255,255,0.1)",
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <span style={{ fontSize: 12, color: "rgba(255,255,255,0.35)" }}>
          © 2026 activeX LLC FZ, Dubai, U.A.E.
        </span>
        <div
          style={{
            display: "flex",
            gap: 10,
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          {[
            { name: "Apple Pay", src: "/images/payments/apple-pay.png" },
            { name: "Visa", src: "/images/payments/visa.png" },
            { name: "Amex", src: "/images/payments/amex.png" },
            { name: "Mastercard", src: "/images/payments/mastercard.png" },
          ].map((p) => (
            <span
              key={p.name}
              className="footer-pay"
              aria-label={p.name}
              title={p.name}
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: 64,
                height: 36,
                padding: "0 8px",
                borderRadius: 6,
                background: "#fff",
                boxSizing: "border-box",
              }}
            >
              <img
                src={p.src}
                alt={p.name}
                style={{
                  width: "100%",
                  height: 18,
                  objectFit: "contain",
                  display: "block",
                }}
              />
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
