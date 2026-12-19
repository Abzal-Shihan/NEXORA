import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const revealSelector = [
  "main > section:not(.college-directory)",
  ".college-details-page > section",
  "main > section > .hero-content",
  "main > section > .hero-visual",
  ".featured-heading",
  ".preferred-heading",
  ".preferred-carousel",
  ".directory-heading",
  ".directory-controls",
  ".directory-grid > *",
  ".featured-grid > *",
  ".why-college-grid > *",
  ".available-courses-grid > *",
  ".college-detail-hero > *",
  ".college-enquiry-section > *",
].join(", ");

function ScrollEffects() {
  const { pathname } = useLocation();

  useEffect(() => {
    const isCoursesPage = pathname === "/courses";
    document.body.classList.toggle("courses-page-active", isCoursesPage);
    window.scrollTo({ top: 0, behavior: "instant" });

    if (pathname === "/") {
      document.querySelectorAll(revealSelector).forEach((element) => {
        element.removeAttribute("data-scroll-reveal");
        element.classList.remove("is-visible");
        element.style.removeProperty("--reveal-delay");
      });
      return () => document.body.classList.remove("courses-page-active");
    }

    const elements = document.querySelectorAll(revealSelector);
    if (typeof IntersectionObserver === "undefined") {
      elements.forEach((element) => element.classList.add("is-visible"));
      return () => document.body.classList.remove("courses-page-active");
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    elements.forEach((element, index) => {
      element.dataset.scrollReveal =
        element.matches("main > section, .college-details-page > section")
          ? "section"
          : "item";
      const delay = element.matches(".directory-grid > *")
        ? 0
        : (index % 4) * 90;
      element.style.setProperty("--reveal-delay", `${delay}ms`);
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
      document.body.classList.remove("courses-page-active");
    };
  }, [pathname]);

  return null;
}

export default ScrollEffects;
