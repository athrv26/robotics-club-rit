import { useEffect, useState } from "react";
import { SITE_CONFIG } from "../config";
const navigation = [
  { label: "About", href: "#about" },
  { label: "Sponsors", href: "#sponsors" },
  { label: "Projects", href: "#projects" },
  { label: "Patents", href: "#patents" },
  { label: "Achievements", href: "#achievements" },
  { label: "Events", href: "#events" },
  { label: "Team", href: "#team" }
];
function ThemeIcon({ theme }) {
  if (theme === "light") {
    return (
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
    );
  }
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" />
      <path d="m19.07 4.93-1.41 1.41" />
    </svg>
  );
}
export default function Navbar({ theme = "dark", onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, {
      passive: true
    });
    handleScroll();
    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);
  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => {
      document.body.classList.remove("menu-open");
    };
  }, [menuOpen]);
  const closeMenu = () => setMenuOpen(false);
  const nextThemeLabel = theme === "light" ? "DARK" : "LIGHT";
  return (
    <>
      <header
        className={`navbar ${scrolled ? "scrolled" : ""}`}
      >
        <div className="container navbar-inner">
          <a
            className="brand"
            href="#home"
            onClick={closeMenu}
          >
            <span className="brand-mark">RC</span>
            <span className="brand-name">
              {SITE_CONFIG.clubName}
              <small>{SITE_CONFIG.instituteName}</small>
            </span>
          </a>
          <nav className="desktop-navigation">
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <div className="navbar-actions">
            {onToggleTheme && (
              <button
                type="button"
                className="theme-toggle"
                onClick={onToggleTheme}
                aria-label={`Switch to ${nextThemeLabel.toLowerCase()} mode`}
                aria-pressed={theme === "light"}
                title={`Switch to ${nextThemeLabel.toLowerCase()} mode`}
              >
                <ThemeIcon theme={theme} />
                <span>{nextThemeLabel}</span>
              </button>
            )}
            <a className="nav-button" href="#events">
              JOIN_US
            </a>
            <button
              className={`menu-button ${
                menuOpen ? "active" : ""
              }`}
              type="button"
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((current) => !current)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>
      <aside
        className={`mobile-drawer ${
          menuOpen ? "open" : ""
        }`}
        aria-hidden={!menuOpen}
      >
        <nav>
          {navigation.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              onClick={closeMenu}
            >
              <span>{item.label}</span>
              <small>
                {String(index + 1).padStart(2, "0")}
              </small>
            </a>
          ))}
        </nav>
        <div className="mobile-drawer-actions">
          <a
            className="primary-button"
            href="#events"
            onClick={closeMenu}
          >
            JOIN_US <span>→</span>
          </a>
          {onToggleTheme && (
            <button
              type="button"
              className="secondary-button"
              onClick={onToggleTheme}
            >
              <ThemeIcon theme={theme} />
              <span>{nextThemeLabel}_MODE</span>
            </button>
          )}
        </div>
        <p>
          {SITE_CONFIG.clubName}
          <br />
          {SITE_CONFIG.location}, {SITE_CONFIG.department}
          <br />
          {SITE_CONFIG.instituteName}
        </p>
      </aside>
    </>
  );
}
