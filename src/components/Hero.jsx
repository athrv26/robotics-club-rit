import { useEffect, useRef } from "react";
import { SITE_CONFIG } from "../config";
export default function Hero() {
  const visualRef = useRef(null);
  useEffect(() => {
    const visual = visualRef.current;
    if (
      !visual ||
      !window.matchMedia("(hover: hover)").matches
    ) {
      return undefined;
    }
    const handlePointerMove = (event) => {
      const x = event.clientX / window.innerWidth - 0.5;
      const y = event.clientY / window.innerHeight - 0.5;
      visual.style.transform = `
        perspective(900px)
        rotateY(${x * 7}deg)
        rotateX(${y * -7}deg)
        translate(${x * 16}px, ${y * 16}px)
      `;
    };
    const resetVisual = () => {
      visual.style.transform = "";
    };
    window.addEventListener(
      "pointermove",
      handlePointerMove
    );
    window.addEventListener("pointerleave", resetVisual);
    return () => {
      window.removeEventListener(
        "pointermove",
        handlePointerMove
      );
      window.removeEventListener(
        "pointerleave",
        resetVisual
      );
    };
  }, []);
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="institute-badge hero-reveal">
            <span />
            {SITE_CONFIG.instituteName}
          </div>
          <h1 className="hero-title hero-reveal">
            ROBOTICS
            <br />
            <span>CLUB RIT</span>
          </h1>
          <p className="hero-location hero-reveal">
            {SITE_CONFIG.location} // {SITE_CONFIG.department}
          </p>
          <div className="kinetic-text hero-reveal">
            <div>
              <span>WE DESIGN</span>
              <span>WE BUILD</span>
              <span>WE INNOVATE</span>
              <span>WE COMPETE</span>
              <span>WE DESIGN</span>
            </div>
          </div>
          <p className="hero-description hero-reveal">
            Placeholder description for Robotics Club RIT.
            Replace this line with the club mission and its main
            engineering focus.
          </p>
          <div className="hero-actions hero-reveal">
            <a className="primary-button" href="#events">
              SEE_EVENTS <span>→</span>
            </a>
            <a className="secondary-button" href="#about">
              ABOUT_US
            </a>
          </div>
        </div>
        <div
          ref={visualRef}
          className="hero-visual hero-reveal hud-corners"
        >
          <div className="placeholder-image">
            HERO_VISUAL 3:4
          </div>
          <div className="visual-overlay">
            <span>CAM_01 // ROBOTICS_LAB</span>
            <span>REC ●</span>
          </div>
        </div>
      </div>
      <a className="scroll-indicator" href="#sponsors">
        <span>SCROLL</span>
        <i />
      </a>
    </section>
  );
}