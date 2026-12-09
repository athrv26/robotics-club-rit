import { useEffect, useState } from "react";
import { SITE_CONFIG } from "../config";
const navigation = [
  { label: "About", href: "#about" },
  { label: "Sponsors", href: "#sponsors" },
  { label: "Achievements", href: "#achievements" },
  { label: "Events", href: "#events" },
  { label: "Team", href: "#team" }
];
export default function Navbar() {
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