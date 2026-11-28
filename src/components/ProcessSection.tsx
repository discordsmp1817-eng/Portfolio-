import React from 'react';

const STEPS = [
  {
    num: '01',
    phase: 'Phase 01',
    title: 'Discovery',
    text: 'We talk through your goals, your audience and what success looks like.',
    dir: 'left',
  },
  {
    num: '02',
    phase: 'Phase 02',
    title: 'Planning',
    text: 'I map out the pages, features and timeline with a clear, agreed scope.',
    dir: 'right',
  },
  {
    num: '03',
    phase: 'Phase 03',
    title: 'Design',
    text: 'Wireframes and visual design for you to review and approve before any code.',
    dir: 'left',
  },
  {
    num: '04',
    phase: 'Phase 04',
    title: 'Development',
    text: 'I build a fast, responsive website with clean, maintainable code.',
    dir: 'right',
  },
  {
    num: '05',
    phase: 'Phase 05',
    title: 'Testing',
    text: 'Device and browser checks, speed tuning and your feedback rounds.',
    dir: 'left',
  },
  {
    num: '06',
    phase: 'Phase 06',
    title: 'Launch & Support',
    text: 'We go live together, with guidance and support after launch.',
    dir: 'right',
  },
];

export function ProcessSection() {
  return (
    <section className="process-section" id="process">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="tag" data-reveal="down" data-reveal-dur="650">
              How I Work
            </span>
            <h2 className="section-title" data-reveal="left" data-reveal-dur="800">
              A Simple &amp;<br />Transparent Process
            </h2>
          </div>
          <p
            className="section-intro"
            data-reveal="right"
            data-reveal-dur="750"
            data-reveal-delay="100"
          >
            Six clear steps from the first conversation to launch, so you always know what's happening and what comes next.
          </p>
        </div>

        <div className="process-grid">
          {STEPS.map((step) => (
            <div key={step.num} className="process-step">
              <div className="process-node">
                <div className="process-num" data-reveal="zoom" data-reveal-dur="650">
                  {step.num}
                </div>
              </div>
              <div
                className="process-card-body"
                data-reveal={step.dir}
                data-reveal-dur="750"
              >
                <span className="process-watermark" aria-hidden="true">
                  {step.num}
                </span>
                <span className="process-phase">{step.phase}</span>
                <h3 className="process-title">{step.title}</h3>
                <p className="process-text">{step.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
