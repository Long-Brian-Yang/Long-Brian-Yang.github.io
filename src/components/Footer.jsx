import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import "../css/Footer.css";
import { site } from "../siteConfig";

export default function Footer() {
  const year = new Date().getFullYear();
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const updateBackToTopVisibility = () => setShowBackToTop(window.scrollY > 200);

    updateBackToTopVisibility();
    window.addEventListener("scroll", updateBackToTopVisibility, { passive: true });

    return () => window.removeEventListener("scroll", updateBackToTopVisibility);
  }, []);

  return (
    <footer className="site-footer">
      {import.meta.env.PROD && site.visitorMap && (
        <div className="visitor-map">
          <a href={site.visitorMap.link} target="_blank" rel="noreferrer" title="Visitor map">
            <img src={site.visitorMap.src} alt="Map of website visitors" width="180" height="112" loading="lazy" />
          </a>
        </div>
      )}
      <div className="site-footer-content">
        <p>© {year} {site.copyrightName}. <span className="footer-updated">Last updated: {import.meta.env.VITE_BUILD_DATE}</span></p>
        <button
          className={`back-to-top${showBackToTop ? " is-visible" : ""}`}
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          aria-hidden={!showBackToTop}
          tabIndex={showBackToTop ? 0 : -1}
          title="Back to top"
        >
          <ArrowUp size={19} aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
