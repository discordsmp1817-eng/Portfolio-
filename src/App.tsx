import React, { useEffect, useState, useRef } from 'react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  // Form fields
  const [formData, setFormData] = useState({ name: '', email: '', budget: '', message: '' });

  // Years experience counter & scroll reveals
  const [statsRevealed, setStatsRevealed] = useState(false);
  const statsRef = useRef(null);

  useEffect(() => {
    // Scroll listener for navbar style & scroll progress
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolledPct = height > 0 ? (winScroll / height) : 0;
      document.documentElement.style.setProperty('--p', String(scrolledPct));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    // IntersectionObserver for reveal elements
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          if (entry.target.classList.contains('stats-row')) {
            setStatsRevealed(true);
          }
        }
      });
    }, { threshold: 0.15 });

    document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));
    if (statsRef.current) observer.observe(statsRef.current);

    // Init Hyperspeed background if available
    const hyperHost = document.getElementById('hyperspeed');
    if (hyperHost && window.Hyperspeed) {
      try {
        new window.Hyperspeed(hyperHost, {
          curve: 'winding',
          curvature: 1,
          speed: 1,
          boost: 3,
          fov: 90,
          boostFov: 130,
          lanes: 3,
          roadWidth: 10,
          medianWidth: 2,
          density: 40,
          trailLength: 1,
          lightSize: 1,
          poles: 20,
          dust: 100,
          glow: 0.6,
          reflections: 0.5,
          roadOpacity: 0.1,
          steer: 0.35,
          tailColors: ['#d856bf', '#6750a2', '#c247ac'],
          headColors: ['#03b3c3', '#0e5ea5', '#324555'],
          poleColors: ['#03b3c3'],
          interactive: true,
          reducedMotion: 'ignore'
        });
      } catch (e) {
        console.error('Hyperspeed init error:', e);
      }
    }

    // Custom Cursor logic
    const cursorDot = document.getElementById('cursorDot');
    const cursorRing = document.getElementById('cursorRing');
    const hasFinePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let cursorRaf = null;
    if (cursorDot && cursorRing && hasFinePointer && !prefersReducedMotion) {
      let mouseX = -100;
      let mouseY = -100;
      let ringX = -100;
      let ringY = -100;

      const onMouseMove = (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
      };
      window.addEventListener('mousemove', onMouseMove, { passive: true });

      const renderCursor = () => {
        ringX += (mouseX - ringX) * 0.18;
        ringY += (mouseY - ringY) * 0.18;
        cursorRing.style.transform = `translate(${ringX}px, ${ringY}px)`;
        cursorRaf = requestAnimationFrame(renderCursor);
      };
      cursorRaf = requestAnimationFrame(renderCursor);

      return () => {
        window.removeEventListener('scroll', handleScroll);
        window.removeEventListener('mousemove', onMouseMove);
        if (cursorRaf !== null) cancelAnimationFrame(cursorRaf);
        observer.disconnect();
      };
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormSubmitting(true);
    setFormError('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setFormSubmitted(true);
      } else {
        throw new Error(data.error || 'Failed to send message');
      }
    } catch (err) {
      setFormError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setFormSubmitting(false);
    }
  };

  return (
    <div className="portfolio-app">
      {/* Hyperspeed animated background */}
      <div className="hyperspeed-container" id="hyperspeed" aria-hidden="true"></div>

      {/* Custom Mouse Cursor */}
      <div className="cursor-dot" id="cursorDot"></div>
      <div className="cursor-ring" id="cursorRing"></div>

      {/* Navigation */}
      <header className={`header ${scrolled ? 'scrolled' : ''}`} id="navbar">
        <div className="container nav-content">
          <a href="#home" className="logo" aria-label="Pavan Ambulkar, back to top">
            <span className="logo-mark"></span>
          </a>

          <nav className="desktop-nav" aria-label="Primary">
            <a href="#services" className="nav-link" data-section="services">Services</a>
            <a href="#work" className="nav-link" data-section="work">Work</a>
            <a href="#about" className="nav-link" data-section="about">About</a>
            <a href="#contact" className="nav-link" data-section="contact">Contact</a>
          </nav>

          <div className="nav-actions">
            <a href="#contact" className="btn btn-dark nav-btn">
              <span className="nav-btn-dot"></span>
              <span>Hire Me</span>
              <svg className="icon-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="7" y1="17" x2="17" y2="7"></line>
                <polyline points="7 7 17 7 17 17"></polyline>
              </svg>
            </a>
            <button 
              className={`mobile-toggle ${mobileMenuOpen ? 'active' : ''}`} 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation"
            >
              <span></span>
              <span></span>
            </button>
          </div>
          <span className="nav-progress" id="navProgress" aria-hidden="true"></span>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
        <nav className="mobile-nav-links">
          <a href="#services" className="mobile-link" onClick={() => setMobileMenuOpen(false)}><span className="mobile-num">01</span>Services</a>
          <a href="#work" className="mobile-link" onClick={() => setMobileMenuOpen(false)}><span className="mobile-num">02</span>Work</a>
          <a href="#about" className="mobile-link" onClick={() => setMobileMenuOpen(false)}><span className="mobile-num">03</span>About</a>
          <a href="#contact" className="mobile-link" onClick={() => setMobileMenuOpen(false)}><span className="mobile-num">04</span>Contact</a>
          <a href="#contact" className="btn btn-dark mobile-btn" onClick={() => setMobileMenuOpen(false)}>Hire Me</a>
        </nav>
      </div>

      <main>
        {/* Hero Section */}
        <section className="hero" id="home">
          <div className="container hero-container">
            <div className="hero-top" data-reveal="down">
              <div className="tag badge-pulse">
                <span className="pulse-dot"></span>
                Freelance Web Developer
              </div>
            </div>

            <div className="hero-center">
              <h1 className="hero-title" data-reveal="left">
                <span className="line-mask"><span className="line-reveal">Modern Websites for</span></span>
                <span className="line-mask"><span className="line-reveal"><span className="text-gradient">Real Businesses.</span></span></span>
              </h1>

              <div className="hero-subrow">
                <p className="hero-desc" data-reveal="up">
                  I design and build fast, responsive websites that help small businesses and startups look professional, get found online and turn visitors into customers.
                </p>
                <div className="hero-ctas" data-reveal="up">
                  <a href="#contact" className="btn btn-dark">
                    Get Free Consultation
                    <svg className="icon-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="7" y1="17" x2="17" y2="7"></line>
                      <polyline points="7 7 17 7 17 17"></polyline>
                    </svg>
                  </a>
                  <a href="#work" className="btn btn-ghost">View Work</a>
                </div>
              </div>

              <div className="hero-chips" data-reveal="right">
                <span className="tag">Responsive Design</span>
                <span className="tag">Fast Loading</span>
                <span className="tag">SEO Friendly</span>
                <span className="tag">Clean Code</span>
              </div>
            </div>

            <div className="hero-bottom" data-reveal="up">
              <div className="social-tags">
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="link-underline social-link">LinkedIn</a>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="link-underline social-link">GitHub</a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="link-underline social-link">Twitter / X</a>
              </div>
              <a href="#services" className="scroll-down">
                <svg className="scroll-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <polyline points="19 12 12 19 5 12"></polyline>
                </svg>
                Scroll
              </a>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="services-section" id="services">
          <div className="container">
            <div className="section-head text-light">
              <div>
                <span className="tag tag-light" data-reveal="down">What I Do</span>
                <h2 className="section-title" data-reveal="left">My Services</h2>
              </div>
              <p className="section-intro" data-reveal="right">Everything your business needs to get online and grow: from the first sketch to a launched, fast and easy-to-use website.</p>
            </div>

            <div className="services-creative-grid">
              <div className="creative-service-card" data-reveal="up">
                <div className="service-glow-orb"></div>
                <div className="service-top-row">
                  <span className="service-index">01</span>
                  <div className="service-badge-pill">Design</div>
                </div>
                <h3 className="service-name">UI/UX Design</h3>
                <p className="service-summary">Clean, modern layouts that are easy to use and guide visitors naturally towards getting in touch or buying.</p>
                <div className="service-features">
                  <div className="feature-item"><span className="feature-dot"></span>Wireframes &amp; clickable prototypes</div>
                  <div className="feature-item"><span className="feature-dot"></span>Mobile-first, responsive layouts</div>
                  <div className="feature-item"><span className="feature-dot"></span>Clear, conversion-focused user flows</div>
                </div>
                <div className="service-footer-visual">
                  <div className="bar-visual"><span style={{ width: '90%' }}></span></div>
                </div>
              </div>

              <div className="creative-service-card" data-reveal="up">
                <div className="service-glow-orb"></div>
                <div className="service-top-row">
                  <span className="service-index">02</span>
                  <div className="service-badge-pill">Development</div>
                </div>
                <h3 className="service-name">Web Development</h3>
                <p className="service-summary">Fast, accessible websites built with clean code, from simple landing pages to full business websites.</p>
                <div className="service-features">
                  <div className="feature-item"><span className="feature-dot"></span>Business sites &amp; landing pages</div>
                  <div className="feature-item"><span className="feature-dot"></span>Works on every screen size</div>
                  <div className="feature-item"><span className="feature-dot"></span>Speed &amp; SEO best practices</div>
                </div>
                <div className="service-footer-visual">
                  <div className="bar-visual"><span style={{ width: '95%' }}></span></div>
                </div>
              </div>

              <div className="creative-service-card" data-reveal="up">
                <div className="service-glow-orb"></div>
                <div className="service-top-row">
                  <span className="service-index">03</span>
                  <div className="service-badge-pill">Advisory</div>
                </div>
                <h3 className="service-name">Consulting</h3>
                <p className="service-summary">Honest, practical advice on your website and online presence before you spend on building or redesigning.</p>
                <div className="service-features">
                  <div className="feature-item"><span className="feature-dot"></span>Website &amp; UX audits</div>
                  <div className="feature-item"><span className="feature-dot"></span>Project scoping &amp; planning</div>
                  <div className="feature-item"><span className="feature-dot"></span>SEO &amp; conversion guidance</div>
                </div>
                <div className="service-footer-visual">
                  <div className="bar-visual"><span style={{ width: '85%' }}></span></div>
                </div>
              </div>
            </div>

            <div className="creative-marquee-banner" data-reveal="up">
              <div className="marquee-track">
                <span>DISCOVERY ✦ DESIGN ✦ DEVELOPMENT ✦ TESTING ✦ LAUNCH ✦ SUPPORT ✦</span>
                <span aria-hidden="true">DISCOVERY ✦ DESIGN ✦ DEVELOPMENT ✦ TESTING ✦ LAUNCH ✦ SUPPORT ✦</span>
                <span aria-hidden="true">DISCOVERY ✦ DESIGN ✦ DEVELOPMENT ✦ TESTING ✦ LAUNCH ✦ SUPPORT ✦</span>
                <span aria-hidden="true">DISCOVERY ✦ DESIGN ✦ DEVELOPMENT ✦ TESTING ✦ LAUNCH ✦ SUPPORT ✦</span>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Projects Section */}
        <section className="work-section" id="work">
          <div className="container">
            <div className="section-head">
              <div>
                <span className="tag" data-reveal="down">Featured Projects</span>
                <h2 className="section-title" data-reveal="left">Real Projects.<br />Real Clients.</h2>
              </div>
              <a href="#contact" className="link-underline all-link" data-reveal="right">Have a project in mind?</a>
            </div>

            <div className="projects-list">
              <a href="https://hosselectronics.com" target="_blank" rel="noopener noreferrer" className="project-card project-card-showcase" data-reveal="up">
                <div className="project-head">
                  <div className="project-meta">
                    <span className="project-num">01</span>
                    <span className="project-cat">Corporate Website · Web Design · Development</span>
                  </div>
                  <div className="project-year-wrap">
                    <span className="project-year">2026</span>
                    <div className="project-arrow-circle">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
                    </div>
                  </div>
                </div>
                <div className="project-preview-wrap">
                  <div className="project-preview-frame">
                    <img src="/assets/aistudio/image_fed10ddd.png" alt="Hoss Electronics live website preview" referrerPolicy="no-referrer" loading="lazy" />
                    <div className="project-preview-scrim" aria-hidden="true"></div>
                  </div>
                </div>
                <div className="project-showcase-footer">
                  <div className="project-showcase-copy">
                    <h3 className="project-title">Hoss Electronics</h3>
                    <p className="project-desc">A corporate website for an electronics manufacturing services company covering PCB assembly, box build, cable harness and prototyping, with dedicated service pages and a clear path to request a quote.</p>
                  </div>
                  <div className="project-showcase-actions">
                    <div className="project-tags">
                      <span className="tag">Corporate Website</span>
                      <span className="tag">Responsive</span>
                      <span className="tag">hosselectronics.com</span>
                    </div>
                    <span className="project-link">
                      Visit live site
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
                    </span>
                  </div>
                </div>
              </a>

              <a href="https://vasubakery.vercel.app" target="_blank" rel="noopener noreferrer" className="project-card project-card-showcase" data-reveal="up">
                <div className="project-head">
                  <div className="project-meta">
                    <span className="project-num">02</span>
                    <span className="project-cat">E-Commerce · Web Design · Development</span>
                  </div>
                  <div className="project-year-wrap">
                    <span className="project-year">2026</span>
                    <div className="project-arrow-circle">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
                    </div>
                  </div>
                </div>
                <div className="project-preview-wrap">
                  <div className="project-preview-frame">
                    <img src="/assets/aistudio/image_34b78c23.png" alt="Vasu Bakery live website preview" referrerPolicy="no-referrer" loading="lazy" />
                    <div className="project-preview-scrim" aria-hidden="true"></div>
                  </div>
                </div>
                <div className="project-showcase-footer">
                  <div className="project-showcase-copy">
                    <h3 className="project-title">Vasu Bakery</h3>
                    <p className="project-desc">A modern e-commerce and showcase website for Vasu Bakery, featuring delicious product collections, cake ordering options, and a clean responsive customer interface.</p>
                  </div>
                  <div className="project-showcase-actions">
                    <div className="project-tags">
                      <span className="tag">E-Commerce</span>
                      <span className="tag">Responsive</span>
                      <span className="tag">vasubakery.vercel.app</span>
                    </div>
                    <span className="project-link">
                      Visit live site
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
                    </span>
                  </div>
                </div>
              </a>

              <a href="https://nationalbakeryvadodara.vercel.app" target="_blank" rel="noopener noreferrer" className="project-card project-card-showcase" data-reveal="up">
                <div className="project-head">
                  <div className="project-meta">
                    <span className="project-num">03</span>
                    <span className="project-cat">Local Business · Bakery · Web Design</span>
                  </div>
                  <div className="project-year-wrap">
                    <span className="project-year">2026</span>
                    <div className="project-arrow-circle">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
                    </div>
                  </div>
                </div>
                <div className="project-preview-wrap">
                  <div className="project-preview-frame">
                    <img src="/assets/aistudio/image_711f1181.png" alt="National Bakery live website preview" referrerPolicy="no-referrer" loading="lazy" />
                    <div className="project-preview-scrim" aria-hidden="true"></div>
                  </div>
                </div>
                <div className="project-showcase-footer">
                  <div className="project-showcase-copy">
                    <h3 className="project-title">National Bakery</h3>
                    <p className="project-desc">A vibrant business website for National Bakery in Vadodara, highlighting artisanal breads, custom cakes, specialty sweets, and store contact info.</p>
                  </div>
                  <div className="project-showcase-actions">
                    <div className="project-tags">
                      <span className="tag">Bakery</span>
                      <span className="tag">Responsive</span>
                      <span className="tag">nationalbakeryvadodara.vercel.app</span>
                    </div>
                    <span className="project-link">
                      Visit live site
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
                    </span>
                  </div>
                </div>
              </a>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="about-section" id="about">
          <div className="container about-grid">
            <div className="about-left">
              <div className="about-avatar about-avatar-media" aria-hidden="true" data-reveal="left">
                <img src="/logo.jpg" alt="Pavan Ambulkar Logo" />
                <span className="about-avatar-badge"><span className="pulse-dot"></span>Available</span>
              </div>

              <span className="tag" data-reveal="down">About Me</span>
              <h2 className="section-title about-heading" data-reveal="right">
                Hi, I'm<br />
                <em className="text-muted">Pavan Ambulkar.</em>
              </h2>
              <p className="about-text" data-reveal="right">
                I'm a freelance web developer and designer with 2-3 years of experience helping small businesses and startups get online with fast, good-looking websites that people actually enjoy using.
              </p>
              <p className="about-text" data-reveal="right">
                I handle both design and development, so you work with one person from the first idea to launch day. Clear communication, honest timelines and clean work on every project.
              </p>

              <div className={`stats-row stats-row-3 ${statsRevealed ? 'is-revealed' : ''}`} ref={statsRef}>
                <div className="stat-item" data-reveal="up">
                  <div className="stat-number">{statsRevealed ? '3' : '0'}</div>
                  <div className="stat-label">Years Experience</div>
                </div>
                <div className="stat-item" data-reveal="up">
                  <div className="stat-number">{statsRevealed ? '3' : '0'}</div>
                  <div className="stat-label">Projects Delivered</div>
                </div>
                <div className="stat-item" data-reveal="up">
                  <div className="stat-number">{statsRevealed ? '24h' : '0h'}</div>
                  <div className="stat-label">Reply Time</div>
                </div>
              </div>
            </div>

            <div className="about-right">
              <div className="value-grid">
                <div className="value-card" data-reveal="up">
                  <div className="value-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"></path></svg>
                  </div>
                  <div>
                    <h3 className="value-title">Clean, modern design</h3>
                    <p className="value-text">Sharp layouts that represent your brand well and stay out of your visitors' way.</p>
                  </div>
                </div>
                <div className="value-card" data-reveal="up">
                  <div className="value-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
                  </div>
                  <div>
                    <h3 className="value-title">Built to perform</h3>
                    <p className="value-text">Lightweight code, optimised images and SEO basics from day one.</p>
                  </div>
                </div>
                <div className="value-card" data-reveal="up">
                  <div className="value-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                  </div>
                  <div>
                    <h3 className="value-title">Clear communication</h3>
                    <p className="value-text">Regular updates, honest timelines and no surprises along the way.</p>
                  </div>
                </div>
              </div>

              <div className="stack-block">
                <p className="stack-label" data-reveal="left">Core Tech Stack</p>
                <div className="stack-tags">
                  <span className="tag stack-chip" data-reveal="zoom">HTML5</span>
                  <span className="tag stack-chip" data-reveal="zoom">CSS</span>
                  <span className="tag stack-chip" data-reveal="zoom">JavaScript</span>
                  <span className="tag stack-chip" data-reveal="zoom">React</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="process-section" id="process">
          <div className="container">
            <div className="section-head">
              <div>
                <span className="tag" data-reveal="down">How I Work</span>
                <h2 className="section-title" data-reveal="left">A Simple &amp;<br />Transparent Process</h2>
              </div>
              <p className="section-intro" data-reveal="right">Six clear steps from the first conversation to launch, so you always know what's happening and what comes next.</p>
            </div>

            <div className="process-grid">
              <div className="process-step">
                <div className="process-node"><div className="process-num" data-reveal="zoom">01</div></div>
                <div className="process-card-body" data-reveal="left">
                  <span className="process-watermark" aria-hidden="true">01</span>
                  <span className="process-phase">Phase 01</span>
                  <h3 className="process-title">Discovery</h3>
                  <p className="process-text">We talk through your goals, your audience and what success looks like.</p>
                </div>
              </div>
              <div className="process-step">
                <div className="process-node"><div className="process-num" data-reveal="zoom">02</div></div>
                <div className="process-card-body" data-reveal="right">
                  <span className="process-watermark" aria-hidden="true">02</span>
                  <span className="process-phase">Phase 02</span>
                  <h3 className="process-title">Planning</h3>
                  <p className="process-text">I map out the pages, features and timeline with a clear, agreed scope.</p>
                </div>
              </div>
              <div className="process-step">
                <div className="process-node"><div className="process-num" data-reveal="zoom">03</div></div>
                <div className="process-card-body" data-reveal="left">
                  <span className="process-watermark" aria-hidden="true">03</span>
                  <span className="process-phase">Phase 03</span>
                  <h3 className="process-title">Design</h3>
                  <p className="process-text">Wireframes and visual design for you to review and approve before any code.</p>
                </div>
              </div>
              <div className="process-step">
                <div className="process-node"><div className="process-num" data-reveal="zoom">04</div></div>
                <div className="process-card-body" data-reveal="right">
                  <span className="process-watermark" aria-hidden="true">04</span>
                  <span className="process-phase">Phase 04</span>
                  <h3 className="process-title">Development</h3>
                  <p className="process-text">I build a fast, responsive website with clean, maintainable code.</p>
                </div>
              </div>
              <div className="process-step">
                <div className="process-node"><div className="process-num" data-reveal="zoom">05</div></div>
                <div className="process-card-body" data-reveal="left">
                  <span className="process-watermark" aria-hidden="true">05</span>
                  <span className="process-phase">Phase 05</span>
                  <h3 className="process-title">Testing</h3>
                  <p className="process-text">Device and browser checks, speed tuning and your feedback rounds.</p>
                </div>
              </div>
              <div className="process-step">
                <div className="process-node"><div className="process-num" data-reveal="zoom">06</div></div>
                <div className="process-card-body" data-reveal="right">
                  <span className="process-watermark" aria-hidden="true">06</span>
                  <span className="process-phase">Phase 06</span>
                  <h3 className="process-title">Launch &amp; Support</h3>
                  <p className="process-text">We go live together, with guidance and support after launch.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="contact-section" id="contact">
          <div className="container contact-grid">
            <div className="contact-left" data-reveal="left">
              <div className="contact-intro">
                <span className="tag tag-light" data-reveal="down">Get In Touch</span>
                <h2 className="contact-title" data-reveal="up">
                  Let's Build<br />
                  <span className="text-faded">Something</span><br />
                  <span className="text-gradient">Great.</span>
                </h2>
                <p className="contact-sub" data-reveal="up">
                  Have a project in mind or need advice on your website? Send me a message and I'll get back to you within 24 hours.
                </p>
              </div>

              <div className="contact-details">
                <a href="mailto:pavanambulkar18@gmail.com" className="contact-item contact-item-link" data-reveal="up">
                  <div className="contact-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                  </div>
                  <div className="contact-item-body">
                    <div className="contact-meta-label">Direct Email</div>
                    <div className="contact-meta-val">pavanambulkar18@gmail.com</div>
                  </div>
                  <svg className="contact-item-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
                </a>
                <div className="contact-item" data-reveal="up">
                  <div className="contact-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                  </div>
                  <div className="contact-item-body">
                    <div className="contact-meta-label">Location</div>
                    <div className="contact-meta-val">Available Worldwide (Remote)</div>
                  </div>
                </div>
                <div className="contact-item" data-reveal="up">
                  <div className="contact-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                  </div>
                  <div className="contact-item-body">
                    <div className="contact-meta-label">Response Time</div>
                    <div className="contact-meta-val">Within 24 hours</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-right" data-reveal="right">
              <div className="form-card">
                <div className="form-card-header">
                  <span className="form-status-title">Project Inquiry</span>
                  <span className="form-header-meta">Direct to inbox · 24h reply</span>
                </div>

                <div id="formSuccessMessage" className={`form-success ${formSubmitted ? '' : 'hidden'}`}>
                  <div className="success-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                  </div>
                  <h3>Inquiry Received</h3>
                  <p>Thank you for reaching out. Your project brief has been sent directly to my inbox, and I will review your requirements and reply within 24 hours.</p>
                </div>

                <form id="contactForm" className={`contact-form ${formSubmitted ? 'hidden' : ''}`} onSubmit={handleFormSubmit}>
                  {formError && (
                    <div className="form-error-banner" style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', color: '#f87171', padding: '12px 16px', borderRadius: '8px', marginBottom: '16px', fontSize: '14px' }}>
                      {formError}
                    </div>
                  )}
                  <div className="form-row">
                    <div className="form-group" data-reveal="up">
                      <label htmlFor="name">Your Name</label>
                      <input 
                        type="text" 
                        id="name" 
                        name="name" 
                        placeholder="Jane Doe" 
                        value={formData.name}
                        onChange={e => setFormData({...formData, name: e.target.value})}
                        required 
                      />
                    </div>
                    <div className="form-group" data-reveal="up">
                      <label htmlFor="email">Email Address</label>
                      <input 
                        type="email" 
                        id="email" 
                        name="email" 
                        placeholder="jane@company.com" 
                        value={formData.email}
                        onChange={e => setFormData({...formData, email: e.target.value})}
                        required 
                      />
                    </div>
                  </div>

                  <div className="form-group" data-reveal="up">
                    <label htmlFor="budget">Project Budget (₹)</label>
                    <input 
                      type="number" 
                      id="budget" 
                      name="budget" 
                      min="1" 
                      step="1" 
                      placeholder="e.g. 15000" 
                      value={formData.budget}
                      onChange={e => setFormData({...formData, budget: e.target.value})}
                      required 
                    />
                  </div>

                  <div className="form-group" data-reveal="up">
                    <label htmlFor="message">Project Overview</label>
                    <textarea 
                      id="message" 
                      name="message" 
                      rows="4" 
                      placeholder="Tell me about your business, what you need and when you'd like to launch..." 
                      value={formData.message}
                      onChange={e => setFormData({...formData, message: e.target.value})}
                      required
                    ></textarea>
                  </div>

                  <div className="submit-btn-wrap" data-reveal="up">
                    <button type="submit" className="btn btn-light submit-btn" id="submitBtn" disabled={formSubmitting}>
                      <span>{formSubmitting ? 'Sending Message...' : 'Send Message'}</span>
                      <svg className="icon-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-top">
            <div data-reveal="left">
              <span className="footer-logo footer-logo-brand">
                <img src="/logo.jpg" alt="Logo" className="footer-logo-img" />
                <span>Pavan Ambulkar<span className="logo-dot">.</span></span>
              </span>
              <p className="footer-tagline">Freelance web developer building fast, modern websites for real businesses.</p>
            </div>
            <nav className="footer-nav" aria-label="Footer" data-reveal="right">
              <a href="#services" className="link-underline">Services</a>
              <a href="#work" className="link-underline">Work</a>
              <a href="#about" className="link-underline">About</a>
              <a href="#contact" className="link-underline">Contact</a>
            </nav>
            <div className="back-to-top-wrap" data-reveal="zoom">
              <button className="back-to-top" id="backToTop" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} aria-label="Scroll to top">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="19" x2="12" y2="5"></line><polyline points="5 12 12 5 19 12"></polyline></svg>
              </button>
            </div>
          </div>
          <div className="footer-bottom">
            <p data-reveal="left">© 2026 Pavan Ambulkar. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
