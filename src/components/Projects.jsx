import { useEffect, useRef, useState } from "react";
import SectionHeader from "./SectionHeader";

const FEATURED_PROJECT_COUNT = 3;

function isUsableLink(url) {
  if (typeof url !== "string") {
    return false;
  }
  const trimmed = url.trim();
  return (
    trimmed !== "" &&
    trimmed !== "#" &&
    trimmed !== "https://drive.google.com" &&
    trimmed !== "https://drive.google.com/"
  );
}

function ProjectMedia({ project, className = "project-media" }) {
  const [imageError, setImageError] = useState(false);
  const showImage = Boolean(project.image) && !imageError;

  return (
    <div className={`${className} hud-corners`}>
      {showImage ? (
        <img
          src={project.image}
          alt={project.title || "Project preview"}
          loading="lazy"
          style={{
            objectPosition: project.imagePosition || "center"
          }}
          onError={() => setImageError(true)}
        />
      ) : (
        <div className="placeholder-image">PROJECT_VISUAL</div>
      )}
      {project.isWinner && (
        <span className="project-winner-badge">// WINNER</span>
      )}
    </div>
  );
}

function GitHubIcon() {
  return (
    <svg
      width="14"
      height="14"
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
  );
}

function ExternalLinkIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </svg>
  );
}

function ProjectLinks({ project, linkTabIndex }) {
  const hasMedia = isUsableLink(project.mediaUrl);
  const hasGithub = isUsableLink(project.githubUrl);
  const hasLive = isUsableLink(project.liveUrl);

  if (!hasMedia && !hasGithub && !hasLive) {
    return null;
  }

  return (
    <div className="project-links">
      {hasMedia && (
        <a
          href={project.mediaUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={linkTabIndex}
        >
          <ExternalLinkIcon />
          WATCH_MORE <span>→</span>
        </a>
      )}
      {hasGithub && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={linkTabIndex}
        >
          <GitHubIcon />
          GITHUB <span>→</span>
        </a>
      )}
      {hasLive && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="project-link-live"
          tabIndex={linkTabIndex}
        >
          <ExternalLinkIcon />
          LIVE_SITE <span>→</span>
        </a>
      )}
    </div>
  );
}

function ProjectCard({ project, duplicate = false }) {
  const technologies = Array.isArray(project.technologies)
    ? project.technologies
    : [];

  return (
    <article
      className={`project-card ${
        project.isWinner ? "project-card-winner" : ""
      }`}
      aria-hidden={duplicate || undefined}
    >
      <ProjectMedia project={project} />
      <div className="project-body">
        <h3>{project.title || "Project Title"}</h3>
        <p>
          {project.description ||
            "Project details will appear here."}
        </p>
        {technologies.length > 0 && (
          <div className="project-tech">
            {technologies.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        )}
        <ProjectLinks
          project={project}
          linkTabIndex={duplicate ? -1 : undefined}
        />
      </div>
    </article>
  );
}

function ProjectSpotlightModal({ projects, onClose }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollerRef = useRef(null);
  const slideRefs = useRef([]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowDown" || event.key === "PageDown") {
        event.preventDefault();
        const nextIndex = Math.min(projects.length - 1, activeIndex + 1);
        slideRefs.current[nextIndex]?.scrollIntoView({
          behavior: "smooth"
        });
      } else if (event.key === "ArrowUp" || event.key === "PageUp") {
        event.preventDefault();
        const prevIndex = Math.max(0, activeIndex - 1);
        slideRefs.current[prevIndex]?.scrollIntoView({
          behavior: "smooth"
        });
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, onClose, projects.length]);

  useEffect(() => {
    const root = scrollerRef.current;
    if (!root) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }
          const idx = Number(entry.target.getAttribute("data-index"));
          if (!Number.isNaN(idx)) {
            setActiveIndex(idx);
          }
        });
      },
      {
        root,
        threshold: 0.6
      }
    );

    slideRefs.current.forEach((slide) => {
      if (slide) {
        observer.observe(slide);
      }
    });

    return () => observer.disconnect();
  }, [projects.length]);

  const jumpToSlide = (index) => {
    const bounded = Math.max(0, Math.min(projects.length - 1, index));
    slideRefs.current[bounded]?.scrollIntoView({
      behavior: "smooth"
    });
  };

  return (
    <div
      className="projects-spotlight"
      id="projects-spotlight"
      role="dialog"
      aria-modal="true"
      aria-label="Project showcase"
    >
      <header className="spotlight-topbar">
        <div className="spotlight-status">
          <span className="spotlight-kicker">// PROJECT_ARCHIVE</span>
          <strong>
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(projects.length).padStart(2, "0")}
          </strong>
        </div>

        <nav
          className="spotlight-pills"
          aria-label="Select project"
        >
          {projects.map((project, index) => (
            <button
              key={project.id || `${project.title}-${index}`}
              type="button"
              className={`spotlight-pill ${
                index === activeIndex ? "active" : ""
              }`}
              onClick={() => jumpToSlide(index)}
              aria-label={`Go to project ${index + 1}: ${project.title}`}
            >
              {String(index + 1).padStart(2, "0")}
            </button>
          ))}
        </nav>

        <div className="spotlight-controls">
          <button
            type="button"
            className="spotlight-nav-btn"
            onClick={() => jumpToSlide(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous project"
          >
            ↑
          </button>
          <button
            type="button"
            className="spotlight-nav-btn"
            onClick={() => jumpToSlide(activeIndex + 1)}
            disabled={activeIndex === projects.length - 1}
            aria-label="Next project"
          >
            ↓
          </button>
          <button
            type="button"
            className="spotlight-close-btn"
            onClick={onClose}
          >
            CLOSE <span>×</span>
          </button>
        </div>
      </header>

      <div className="spotlight-scroller" ref={scrollerRef}>
        {projects.map((project, index) => {
          const technologies = Array.isArray(project.technologies)
            ? project.technologies
            : [];
          const isLast = index === projects.length - 1;

          return (
            <section
              className="spotlight-slide"
              key={`spotlight-${project.id || project.title}-${index}`}
              data-index={index}
              ref={(element) => {
                slideRefs.current[index] = element;
              }}
            >
              <div className="spotlight-slide-inner">
                <ProjectMedia
                  project={project}
                  className="spotlight-media"
                />
                <div className="spotlight-details">
                  <div className="spotlight-meta">
                    <span>
                      // PROJECT_{String(index + 1).padStart(2, "0")}
                    </span>
                    {project.isWinner && (
                      <span className="spotlight-winner-tag">
                        AWARD_WINNER
                      </span>
                    )}
                  </div>
                  <h3>{project.title || "Project Title"}</h3>
                  <p>
                    {project.description ||
                      "Project details will appear here."}
                  </p>
                  {technologies.length > 0 && (
                    <div className="project-tech">
                      {technologies.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                  )}
                  <ProjectLinks project={project} />
                </div>
              </div>
              <button
                type="button"
                className="spotlight-scroll-cue"
                onClick={() =>
                  jumpToSlide(isLast ? 0 : index + 1)
                }
              >
                {isLast
                  ? "BACK TO PROJECT_01 ↑"
                  : "SCROLL FOR NEXT PROJECT ↓"}
              </button>
            </section>
          );
        })}
      </div>
    </div>
  );
}

export default function Projects({ projects, loading }) {
  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const hasProjects =
    Array.isArray(projects) && projects.length > 0;
  const canExpand =
    hasProjects && projects.length > FEATURED_PROJECT_COUNT;
  const featuredProjects = hasProjects
    ? projects.slice(0, FEATURED_PROJECT_COUNT)
    : [];
  const remainingCount = hasProjects
    ? Math.max(0, projects.length - FEATURED_PROJECT_COUNT)
    : 0;

  return (
    <section id="projects">
      <div className="container">
        <SectionHeader
          number={3}
          title="Featured"
          fadedTitle="Projects"
          label="HARDWARE & SOFTWARE"
        />
      </div>
      {loading ? (
        <div className="container">
          <div className="projects-marquee-skeleton">
            {[1, 2, 3].map((item) => (
              <div className="project-skeleton" key={item}>
                <div className="project-skeleton-media" />
                <span />
                <span />
                <span />
              </div>
            ))}
          </div>
        </div>
      ) : hasProjects ? (
        <div className="projects-reveal hud-card">
          <div className="project-marquee">
            <div className="project-track" id="projects-track">
              {featuredProjects.map((project, index) => (
                <ProjectCard
                  key={`original-${project.id || project.title}-${index}`}
                  project={project}
                />
              ))}
              {featuredProjects.map((project, index) => (
                <ProjectCard
                  key={`duplicate-${project.id || project.title}-${index}`}
                  project={project}
                  duplicate
                />
              ))}
            </div>
          </div>
          {canExpand && (
            <div className="container">
              <div className="projects-actions">
                <button
                  type="button"
                  className="secondary-button projects-toggle-btn"
                  aria-expanded={spotlightOpen}
                  aria-controls="projects-spotlight"
                  onClick={() => setSpotlightOpen(true)}
                >
                  EXPLORE_MORE ({remainingCount} MORE){" "}
                  <span>→</span>
                </button>
              </div>
            </div>
          )}
          {spotlightOpen && (
            <ProjectSpotlightModal
              projects={projects}
              onClose={() => setSpotlightOpen(false)}
            />
          )}
        </div>
      ) : (
        <div className="container">
          <div className="empty-state">
            <strong>// NO_PROJECTS</strong>
            Projects will appear here.
          </div>
        </div>
      )}
    </section>
  );
}
