import React from 'react';

export function AboutSection() {
  return (
    <section className="about-section" id="about">
      <div className="container about-grid">
        <div className="about-left">
          <div
            className="about-avatar about-avatar-media"
            aria-hidden="true"
            data-reveal="left"
            data-reveal-dur="800"
          >
            <img src="/logo.jpg" alt="Pavan Ambulkar Logo" />
            <span className="about-avatar-badge">
              <span className="pulse-dot"></span>Available
            </span>
          </div>

          <span className="tag" data-reveal="down" data-reveal-dur="650">
            About Me
          </span>
          <h2
            className="section-title about-heading"
            data-reveal="right"
            data-reveal-dur="800"
            data-reveal-delay="80"
          >
            Hi, I'm<br />
            <em className="text-muted">Pavan Ambulkar.</em>
          </h2>
          <p
            className="about-text"
            data-reveal="right"
            data-reveal-dur="750"
            data-reveal-delay="140"
          >
            I'm a freelance web developer and designer with 2-3 years of experience helping small businesses and startups get online with fast, good-looking websites that people actually enjoy using.
          </p>
          <p
            className="about-text"
            data-reveal="right"
            data-reveal-dur="750"
            data-reveal-delay="220"
          >
            I handle both design and development, so you work with one person from the first idea to launch day. Clear communication, honest timelines and clean work on every project.
          </p>

          <div className="stats-row stats-row-3">
            <div
              className="stat-item"
              data-reveal="up"
              data-reveal-dur="700"
              data-reveal-delay="0"
            >
              <div className="stat-number" data-count-to="3">
                3
              </div>
              <div className="stat-label">Years Experience</div>
            </div>
            <div
              className="stat-item"
              data-reveal="up"
              data-reveal-dur="700"
              data-reveal-delay="120"
            >
              <div className="stat-number" data-count-to="3">
                3
              </div>
              <div className="stat-label">Projects Delivered</div>
            </div>
            <div
              className="stat-item"
              data-reveal="up"
              data-reveal-dur="700"
              data-reveal-delay="240"
            >
              <div className="stat-number" data-count-to="24" data-count-suffix="h">
                24h
              </div>
              <div className="stat-label">Reply Time</div>
            </div>
          </div>
        </div>

        <div className="about-right">
          <div className="value-grid">
            <div
              className="value-card"
              data-reveal="up"
              data-reveal-dur="750"
              data-reveal-delay="0"
            >
              <div className="value-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"></path>
                </svg>
              </div>
              <div>
                <h3 className="value-title">Clean, modern design</h3>
                <p className="value-text">
                  Sharp layouts that represent your brand well and stay out of your visitors' way.
                </p>
              </div>
            </div>
            <div
              className="value-card"
              data-reveal="up"
              data-reveal-dur="750"
              data-reveal-delay="120"
            >
              <div className="value-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
                </svg>
              </div>
              <div>
                <h3 className="value-title">Built to perform</h3>
                <p className="value-text">
                  Lightweight code, optimised images and SEO basics from day one.
                </p>
              </div>
            </div>
            <div
              className="value-card"
              data-reveal="up"
              data-reveal-dur="750"
              data-reveal-delay="240"
            >
              <div className="value-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                </svg>
              </div>
              <div>
                <h3 className="value-title">Clear communication</h3>
                <p className="value-text">
                  Regular updates, honest timelines and no surprises along the way.
                </p>
              </div>
            </div>
          </div>

          <div className="stack-block">
            <p className="stack-label" data-reveal="left" data-reveal-dur="650">
              Core Tech Stack
            </p>
            <div className="stack-tags">
              <span className="tag stack-chip" data-reveal="zoom" data-reveal-dur="650" data-reveal-delay="0">
                HTML5
              </span>
              <span className="tag stack-chip" data-reveal="zoom" data-reveal-dur="650" data-reveal-delay="120">
                CSS
              </span>
              <span className="tag stack-chip" data-reveal="zoom" data-reveal-dur="650" data-reveal-delay="240">
                JavaScript
              </span>
              <span className="tag stack-chip" data-reveal="zoom" data-reveal-dur="650" data-reveal-delay="360">
                React
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
