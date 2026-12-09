import { SITE_CONFIG } from "../config";
export default function Footer() {
  return (
    <footer id="contact">
      <div className="container">
        <div className="footer-title">
          <span>RC</span>
          {SITE_CONFIG.clubName}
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
              <a href="#achievements">Achievements</a>
              <br />
              <a href="#events">Events</a>
              <br />
              <a href="#team">Team</a>
            </p>
          </div>
          <div>
            <h3>// CHANNELS</h3>
            <p>
              <a href="#contact">Instagram</a>
              <br />
              <a href="#contact">LinkedIn</a>
              <br />
              <a href="#contact">YouTube</a>
              <br />
              <a href="#contact">GitHub</a>
            </p>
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