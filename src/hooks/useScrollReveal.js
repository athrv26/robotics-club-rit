import { useEffect } from "react";
export function useScrollReveal(dependency) {
  useEffect(() => {
    const elements = document.querySelectorAll(
      ".hud-card:not(.reveal-bound)"
    );
    if (!elements.length) {
      return undefined;
    }
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      elements.forEach((element) => {
        element.classList.add("in", "reveal-bound");
      });
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -60px 0px"
      }
    );
    elements.forEach((element) => {
      element.classList.add("reveal-bound");
      observer.observe(element);
    });
    return () => observer.disconnect();
  }, [dependency]);
}