import React from 'react';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div data-reveal="left" data-reveal-dur="750" data-reveal-delay="0">
            <span className="footer-logo footer-logo-brand">
              <img src="/logo.jpg" alt="Logo" className="footer-logo-img" />
              <span>
                Pavan Ambulkar<span className="logo-dot">.</span>
              </span>
            </span>
            <p className="footer-tagline">
              Freelance web developer building fast, modern websites for real businesses.
            </p>
          </div>

          <nav
            className="footer-nav"
            aria-label="Footer"
            data-reveal="right"
            data-reveal-dur="750"
            data-reveal-delay="100"
          >
            <a href="#services" className="link-underline">
              Services
            </a>
            <a href="#work" className="link-underline">
              Work
            </a>
            <a href="#about" className="link-underline">
              About
            </a>
            <a href="#contact" className="link-underline">
              Contact
            </a>
          </nav>

          <div
            className="back-to-top-wrap"
            data-reveal="zoom"
            data-reveal-dur="650"
            data-reveal-delay="160"
          >
            <button
              type="button"
              className="back-to-top"
              id="backToTop"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Scroll to top"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="19" x2="12" y2="5"></line>
                <polyline points="5 12 12 5 19 12"></polyline>
              </svg>
            </button>
          </div>
        </div>

        <div className="footer-bottom">
          <p data-reveal="left" data-reveal-dur="700" data-reveal-delay="80">
            © 2026 Pavan Ambulkar. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
