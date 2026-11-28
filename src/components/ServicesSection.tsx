import React from 'react';

export function ServicesSection() {
  return (
    <section className="services-section" id="services">
      <div className="container">
        <div className="section-head text-light">
          <div>
            <span className="tag tag-light" data-reveal="down" data-reveal-dur="600">
              What I Do
            </span>
            <h2 className="section-title" data-reveal="left" data-reveal-dur="800">
              My Services
            </h2>
          </div>
          <p
            className="section-intro"
            data-reveal="right"
            data-reveal-dur="750"
            data-reveal-delay="100"
          >
            Everything your business needs to get online and grow: from the first sketch to a launched, fast and easy-to-use website.
          </p>
        </div>

        <div className="services-creative-grid">
          <div
            className="creative-service-card"
            data-tilt
            data-reveal="up"
            data-reveal-dur="750"
            data-reveal-delay="0"
          >
            <div className="service-glow-orb"></div>
            <div className="service-top-row">
              <span className="service-index">01</span>
              <div className="service-badge-pill">Design</div>
            </div>
            <h3 className="service-name">UI/UX Design</h3>
            <p className="service-summary">
              Clean, modern layouts that are easy to use and guide visitors naturally towards getting in touch or buying.
            </p>
            <div className="service-features">
              <div className="feature-item">
                <span className="feature-dot"></span>Wireframes &amp; clickable prototypes
              </div>
              <div className="feature-item">
                <span className="feature-dot"></span>Mobile-first, responsive layouts
              </div>
              <div className="feature-item">
                <span className="feature-dot"></span>Clear, conversion-focused user flows
              </div>
            </div>
            <div className="service-footer-visual">
              <div className="bar-visual">
                <span style={{ width: '90%' }}></span>
              </div>
            </div>
          </div>

          <div
            className="creative-service-card"
            data-tilt
            data-reveal="up"
            data-reveal-dur="750"
            data-reveal-delay="120"
          >
            <div className="service-glow-orb"></div>
            <div className="service-top-row">
              <span className="service-index">02</span>
              <div className="service-badge-pill">Development</div>
            </div>
            <h3 className="service-name">Web Development</h3>
            <p className="service-summary">
              Fast, accessible websites built with clean code, from simple landing pages to full business websites.
            </p>
            <div className="service-features">
              <div className="feature-item">
                <span className="feature-dot"></span>Business sites &amp; landing pages
              </div>
              <div className="feature-item">
                <span className="feature-dot"></span>Works on every screen size
              </div>
              <div className="feature-item">
                <span className="feature-dot"></span>Speed &amp; SEO best practices
              </div>
            </div>
            <div className="service-footer-visual">
              <div className="bar-visual">
                <span style={{ width: '95%' }}></span>
              </div>
            </div>
          </div>

          <div
            className="creative-service-card"
            data-tilt
            data-reveal="up"
            data-reveal-dur="750"
            data-reveal-delay="240"
          >
            <div className="service-glow-orb"></div>
            <div className="service-top-row">
              <span className="service-index">03</span>
              <div className="service-badge-pill">Advisory</div>
            </div>
            <h3 className="service-name">Consulting</h3>
            <p className="service-summary">
              Honest, practical advice on your website and online presence before you spend on building or redesigning.
            </p>
            <div className="service-features">
              <div className="feature-item">
                <span className="feature-dot"></span>Website &amp; UX audits
              </div>
              <div className="feature-item">
                <span className="feature-dot"></span>Project scoping &amp; planning
              </div>
              <div className="feature-item">
                <span className="feature-dot"></span>SEO &amp; conversion guidance
              </div>
            </div>
            <div className="service-footer-visual">
              <div className="bar-visual">
                <span style={{ width: '85%' }}></span>
              </div>
            </div>
          </div>
        </div>

        <div className="creative-marquee-banner" data-reveal="up" data-reveal-dur="700">
          <div className="marquee-track">
            <span>DISCOVERY ✦ DESIGN ✦ DEVELOPMENT ✦ TESTING ✦ LAUNCH ✦ SUPPORT ✦</span>
            <span aria-hidden="true">DISCOVERY ✦ DESIGN ✦ DEVELOPMENT ✦ TESTING ✦ LAUNCH ✦ SUPPORT ✦</span>
            <span aria-hidden="true">DISCOVERY ✦ DESIGN ✦ DEVELOPMENT ✦ TESTING ✦ LAUNCH ✦ SUPPORT ✦</span>
            <span aria-hidden="true">DISCOVERY ✦ DESIGN ✦ DEVELOPMENT ✦ TESTING ✦ LAUNCH ✦ SUPPORT ✦</span>
          </div>
        </div>
      </div>
    </section>
  );
}
