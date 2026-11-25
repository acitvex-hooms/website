import { Link, useLocation } from "react-router-dom";
import { PAGE_PATHS } from "../lib/tokens";

const LINKS = [
  { to: PAGE_PATHS.programs, label: "Programs" },
  { to: PAGE_PATHS.pricing, label: "Pricing" },
  { to: PAGE_PATHS.coaching, label: "Coaching" },
  { to: PAGE_PATHS.results, label: "Results" },
  { to: PAGE_PATHS.shop, label: "Shop" },
  { to: PAGE_PATHS.blog, label: "Blog" },
];

export function AppSubnav() {
  const { pathname } = useLocation();
  if (pathname !== "/app" && !pathname.startsWith("/app/")) return null;

  return (
    <nav className="app-subnav" aria-label="activeX app">
      {LINKS.map((item) => {
        const active =
          pathname === item.to || pathname.startsWith(`${item.to}/`);
        return (
          <Link
            key={item.to}
            to={item.to}
            className={active ? "is-active" : undefined}
            aria-current={active ? "page" : undefined}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
