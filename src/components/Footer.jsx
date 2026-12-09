import { SITE_CONFIG } from "../config";

const socialChannels = [
  {
    name: "Instagram",
    href: "#contact",
    icon: (
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    )
  },
  {
    name: "LinkedIn",
    href: "#contact",
    icon: (
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    )
  },
  {
    name: "YouTube",
    href: "#contact",
    icon: (
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
        <path d="m10 15 5-3-5-3v6z" />
      </svg>
    )
  },
  {
    name: "GitHub",
    href: "#contact",
    icon: (
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    )
  }
];

export default function Footer() {
  return (
    <footer id="contact">
      <div className="container">
        <div className="footer-title">
          <span className="brand-mark">RC</span>
          <span>{SITE_CONFIG.clubName}</span>
        </div>
        <p className="footer-subtitle">
          {SITE_CONFIG.location} // {SITE_CONFIG.department}{" "}
          // {SITE_CONFIG.instituteName}
        </p>
        <div className="footer-grid">
          <div>
            <h3>// CONTACT_DETAILS</h3>
            <p>
              Captain_Name
              <br />
              +91 00000 00000
              <br />
              Vice_Captain_Name
              <br />
              email@placeholder.com
            </p>
          </div>
          <div>
            <h3>// HEADQUARTER</h3>
            <p>
              {SITE_CONFIG.location}
              <br />
              {SITE_CONFIG.department}
              <br />
              {SITE_CONFIG.instituteName}
              <br />
              {SITE_CONFIG.city}
            </p>
          </div>
          <div>
            <h3>// NAVIGATE</h3>
            <p>
              <a href="#about">About</a>
              <br />
              <a href="#projects">Projects</a>
              <br />
              <a href="#patents">Patents &amp; Papers</a>
              <br />
              <a href="#achievements">Achievements</a>
              <br />
              <a href="#events">Events</a>
              <br />
              <a href="#team">Team</a>
            </p>
          </div>
          <div>
            <h3>// CHANNELS</h3>
            <div className="social-links">
              {socialChannels.map((channel) => (
                <a
                  key={channel.name}
                  className="social-link"
                  href={channel.href}
                  aria-label={channel.name}
                >
                  {channel.icon}
                  <span>{channel.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="footer-status">
          <span>
            STATUS: <strong>ACTIVE</strong>
          </span>
          <span>
            REGION: <strong>{SITE_CONFIG.region}</strong>
          </span>
          <span>
            NODE: <strong>ROBOTICS_LAB</strong>
          </span>
          <span>
            © {SITE_CONFIG.year}{" "}
            <strong>{SITE_CONFIG.clubName}</strong>
          </span>
        </div>
      </div>
    </footer>
  );
}
