import React from 'react';

const PROJECTS = [
  {
    num: '01',
    cat: 'Corporate Website · Web Design · Development',
    year: '2026',
    title: 'Hoss Electronics',
    url: 'https://hosselectronics.com',
    ariaLabel: 'Hoss Electronics — visit hosselectronics.com',
    image: '/assets/aistudio/image_fed10ddd.png',
    alt: 'Hoss Electronics live website preview',
    desc: 'A corporate website for an electronics manufacturing services company covering PCB assembly, box build, cable harness and prototyping, with dedicated service pages and a clear path to request a quote.',
    tags: ['Corporate Website', 'Responsive', 'hosselectronics.com'],
  },
  {
    num: '02',
    cat: 'E-Commerce · Web Design · Development',
    year: '2026',
    title: 'Vasu Bakery',
    url: 'https://vasubakery.vercel.app',
    ariaLabel: 'Vasu Bakery — visit vasubakery.vercel.app',
    image: '/assets/aistudio/image_34b78c23.png',
    alt: 'Vasu Bakery live website preview',
    desc: 'A modern e-commerce and showcase website for Vasu Bakery, featuring delicious product collections, cake ordering options, and a clean responsive customer interface.',
    tags: ['E-Commerce', 'Responsive', 'vasubakery.vercel.app'],
  },
  {
    num: '03',
    cat: 'Local Business · Bakery · Web Design',
    year: '2026',
    title: 'National Bakery',
    url: 'https://nationalbakeryvadodara.vercel.app',
    ariaLabel: 'National Bakery — visit nationalbakeryvadodara.vercel.app',
    image: '/assets/aistudio/image_711f1181.png',
    alt: 'National Bakery live website preview',
    desc: 'A vibrant business website for National Bakery in Vadodara, highlighting artisanal breads, custom cakes, specialty sweets, and store contact info.',
    tags: ['Bakery', 'Responsive', 'nationalbakeryvadodara.vercel.app'],
  },
];

export function WorkSection() {
  return (
    <section className="work-section" id="work">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="tag" data-reveal="down" data-reveal-dur="600">
              Featured Projects
            </span>
            <h2 className="section-title" data-reveal="left" data-reveal-dur="800">
              Real Projects.<br />Real Clients.
            </h2>
          </div>
          <a
            href="#contact"
            className="link-underline all-link"
            data-reveal="right"
            data-reveal-dur="700"
            data-reveal-delay="100"
          >
            Have a project in mind?
          </a>
        </div>

        <div className="projects-list">
          {PROJECTS.map((project) => (
            <a
              key={project.num}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card project-card-showcase"
              aria-label={project.ariaLabel}
              data-reveal="up"
              data-reveal-dur="750"
              data-reveal-delay="0"
            >
              <div
                className="project-head"
                data-reveal="zoom"
                data-reveal-dur="650"
                data-reveal-delay="40"
              >
                <div className="project-meta">
                  <span className="project-num">{project.num}</span>
                  <span className="project-cat">{project.cat}</span>
                </div>
                <div className="project-year-wrap">
                  <span className="project-year">{project.year}</span>
                  <div className="project-arrow-circle">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <line x1="7" y1="17" x2="17" y2="7"></line>
                      <polyline points="7 7 17 7 17 17"></polyline>
                    </svg>
                  </div>
                </div>
              </div>

              <div
                className="project-preview-wrap"
                data-reveal="zoom"
                data-reveal-dur="750"
                data-reveal-delay="80"
              >
                <div className="project-preview-frame">
                  <img
                    src={project.image}
                    alt={project.alt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <div className="project-preview-scrim" aria-hidden="true"></div>
                </div>
              </div>

              <div className="project-showcase-footer">
                <div className="project-showcase-copy">
                  <h3 className="project-title">{project.title}</h3>
                  <p
                    className="project-desc"
                    data-reveal="up"
                    data-reveal-dur="700"
                    data-reveal-delay="120"
                  >
                    {project.desc}
                  </p>
                </div>
                <div className="project-showcase-actions">
                  <div
                    className="project-tags"
                    data-reveal="zoom"
                    data-reveal-dur="650"
                    data-reveal-delay="160"
                  >
                    {project.tags.map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="project-link">
                    Visit live site
                    <svg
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
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
