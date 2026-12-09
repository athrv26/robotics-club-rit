import SectionHeader from "./SectionHeader";
import { SITE_CONFIG } from "../config";
export default function About() {
  return (
    <section id="about">
      <div className="container">
        <SectionHeader
          number={2}
          title="Who"
          fadedTitle="We Are"
          label="MECHATRONICS DEPT. // RIT"
        />
        <div className="about-grid">
          <div className="about-content hud-card">
            <h3>
              ROBOTICS CLUB <span>RIT</span>
            </h3>
            <p>
              Based in the {SITE_CONFIG.location},{" "}
              {SITE_CONFIG.department},{" "}
              {SITE_CONFIG.instituteName}. Replace this
              placeholder with the official club introduction.
            </p>
            <div className="statistics">
              <div>
                <strong>00+</strong>
                <span>MEMBERS</span>
              </div>
              <div>
                <strong>00+</strong>
                <span>PROJECTS</span>
              </div>
              <div>
                <strong>00+</strong>
                <span>AWARDS</span>
              </div>
              <div>
                <strong>YYYY</strong>
                <span>FOUNDED</span>
              </div>
            </div>
          </div>
          <div className="workshop-frame hud-card hud-corners">
            <div className="placeholder-image">
              WORKSHOP_FEED 9:16
            </div>
            <span className="feed-location">
              LOC: ROBOTICS_LAB
            </span>
            <span className="feed-quality">4K_FEED</span>
            <div className="equaliser" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </div>
            <div className="visual-overlay">
              <span>INSIDE_THE_LAB</span>
              <span>00:00 / 00:00</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}