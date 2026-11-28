import React, { useEffect } from 'react';

interface NavbarProps {
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
  onCloseMobileMenu: () => void;
}

export function Navbar({
  mobileMenuOpen,
  onToggleMobileMenu,
  onCloseMobileMenu,
}: NavbarProps) {
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header className="header" id="navbar">
        <div className="container nav-content">
          <a href="#home" className="logo" aria-label="Pavan Ambulkar, back to top">
            <span className="logo-mark"></span>
          </a>

          <nav className="desktop-nav" aria-label="Primary">
            <span className="nav-indicator" id="navIndicator" aria-hidden="true"></span>
            <a href="#services" className="nav-link" data-section="services">Services</a>
            <a href="#work" className="nav-link" data-section="work">Work</a>
            <a href="#about" className="nav-link" data-section="about">About</a>
            <a href="#contact" className="nav-link" data-section="contact">Contact</a>
          </nav>

          <div className="nav-actions">
            <a href="#contact" className="btn btn-dark nav-btn">
              <span className="nav-btn-dot"></span>
              <span>Hire Me</span>
              <svg
                className="icon-arrow"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="7" y1="17" x2="17" y2="7"></line>
                <polyline points="7 7 17 7 17 17"></polyline>
              </svg>
            </a>
            <button
              type="button"
              className={`mobile-toggle ${mobileMenuOpen ? 'active' : ''}`}
              id="menuToggle"
              onClick={onToggleMobileMenu}
              aria-label="Toggle navigation"
              aria-expanded={mobileMenuOpen}
            >
              <span></span>
              <span></span>
            </button>
          </div>

          <span className="nav-progress" id="navProgress" aria-hidden="true"></span>
        </div>
      </header>

      <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`} id="mobileMenu">
        <nav className="mobile-nav-links" aria-label="Mobile navigation">
          <a
            href="#services"
            className="mobile-link"
            style={{ '--i': 0 } as React.CSSProperties}
            onClick={onCloseMobileMenu}
          >
            <span className="mobile-num">01</span>Services
          </a>
          <a
            href="#work"
            className="mobile-link"
            style={{ '--i': 1 } as React.CSSProperties}
            onClick={onCloseMobileMenu}
          >
            <span className="mobile-num">02</span>Work
          </a>
          <a
            href="#about"
            className="mobile-link"
            style={{ '--i': 2 } as React.CSSProperties}
            onClick={onCloseMobileMenu}
          >
            <span className="mobile-num">03</span>About
          </a>
          <a
            href="#contact"
            className="mobile-link"
            style={{ '--i': 3 } as React.CSSProperties}
            onClick={onCloseMobileMenu}
          >
            <span className="mobile-num">04</span>Contact
          </a>
          <a
            href="#contact"
            className="btn btn-dark mobile-btn"
            style={{ '--i': 4 } as React.CSSProperties}
            onClick={onCloseMobileMenu}
          >
            Hire Me
          </a>
        </nav>
      </div>
    </>
  );
}
