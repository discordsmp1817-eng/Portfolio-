import React from 'react';

export function HeroSection() {
  return (
    <section className="hero" id="home">
      <div className="container hero-container">
        <div
          className="hero-top"
          data-reveal="down"
          data-reveal-dur="700"
          data-reveal-delay="0"
        >
          <div className="tag badge-pulse">
            <span className="pulse-dot"></span>
            Freelance Web Developer
          </div>
        </div>

        <div className="hero-center">
          <h1
            className="hero-title"
            data-reveal="left"
            data-reveal-dur="800"
            data-reveal-delay="80"
          >
            <span className="line-mask">
              <span className="line-reveal">Modern Websites for</span>
            </span>
            <span className="line-mask">
              <span className="line-reveal">
                <span className="text-gradient">Real Businesses.</span>
              </span>
            </span>
          </h1>

          <div className="hero-subrow">
            <p
              className="hero-desc"
              data-reveal="up"
              data-reveal-dur="750"
              data-reveal-delay="150"
            >
              I design and build fast, responsive websites that help small businesses and startups look professional, get found online and turn visitors into customers.
            </p>
            <div
              className="hero-ctas"
              data-reveal="up"
              data-reveal-dur="750"
              data-reveal-delay="240"
            >
              <a href="#contact" className="btn btn-dark">
                Get Free Consultation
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
              <a href="#work" className="btn btn-ghost">
                View Work
              </a>
            </div>
          </div>

          <div
            className="hero-chips"
            data-reveal="right"
            data-reveal-dur="750"
            data-reveal-delay="280"
          >
            <span className="tag">Responsive Design</span>
            <span className="tag">Fast Loading</span>
            <span className="tag">SEO Friendly</span>
            <span className="tag">Clean Code</span>
          </div>
        </div>

        <div
          className="hero-bottom"
          data-reveal="up"
          data-reveal-dur="700"
          data-reveal-delay="340"
        >
          <div className="social-tags">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline social-link"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline social-link"
            >
              GitHub
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline social-link"
            >
              Twitter / X
            </a>
          </div>
          <a href="#services" className="scroll-down">
            <svg
              className="scroll-arrow"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <polyline points="19 12 12 19 5 12"></polyline>
            </svg>
            Scroll
          </a>
        </div>
      </div>
    </section>
  );
}
