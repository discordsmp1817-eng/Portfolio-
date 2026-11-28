import React, { useState } from 'react';

export function ContactSection() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', budget: '', message: '' });

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormSubmitting(true);
    setFormError('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setFormSubmitted(true);
      } else {
        throw new Error(data.error || 'Failed to send message');
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Something went wrong. Please try again.';
      setFormError(message);
    } finally {
      setFormSubmitting(false);
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="container contact-grid">
        <div
          className="contact-left"
          data-reveal="left"
          data-reveal-dur="800"
          data-reveal-delay="0"
        >
          <div className="contact-intro">
            <span
              className="tag tag-light"
              data-reveal="down"
              data-reveal-dur="600"
              data-reveal-delay="60"
            >
              Get In Touch
            </span>
            <h2
              className="contact-title"
              data-reveal="up"
              data-reveal-dur="750"
              data-reveal-delay="100"
            >
              Let's Build<br />
              <span className="text-faded">Something</span><br />
              <span className="text-gradient">Great.</span>
            </h2>
            <p
              className="contact-sub"
              data-reveal="up"
              data-reveal-dur="700"
              data-reveal-delay="160"
            >
              Have a project in mind or need advice on your website? Send me a message and I'll get back to you within 24 hours.
            </p>
          </div>

          <div className="contact-details">
            <a
              href="mailto:pavanambulkar18@gmail.com"
              className="contact-item contact-item-link"
              data-reveal="up"
              data-reveal-dur="680"
              data-reveal-delay="180"
            >
              <div className="contact-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
              </div>
              <div className="contact-item-body">
                <div className="contact-meta-label">Direct Email</div>
                <div className="contact-meta-val">pavanambulkar18@gmail.com</div>
              </div>
              <svg
                className="contact-item-arrow"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="7" y1="17" x2="17" y2="7"></line>
                <polyline points="7 7 17 7 17 17"></polyline>
              </svg>
            </a>
            <div
              className="contact-item"
              data-reveal="up"
              data-reveal-dur="680"
              data-reveal-delay="260"
            >
              <div className="contact-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
              </div>
              <div className="contact-item-body">
                <div className="contact-meta-label">Location</div>
                <div className="contact-meta-val">Available Worldwide (Remote)</div>
              </div>
            </div>
            <div
              className="contact-item"
              data-reveal="up"
              data-reveal-dur="680"
              data-reveal-delay="340"
            >
              <div className="contact-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
              </div>
              <div className="contact-item-body">
                <div className="contact-meta-label">Response Time</div>
                <div className="contact-meta-val">Within 24 hours</div>
              </div>
            </div>
          </div>
        </div>

        <div
          className="contact-right"
          data-reveal="right"
          data-reveal-dur="850"
          data-reveal-delay="0"
        >
          <div className="form-card">
            <div className="form-card-header">
              <span className="form-status-title">Project Inquiry</span>
              <span className="form-header-meta">Direct to inbox · 24h reply</span>
            </div>

            {formSubmitted ? (
              <div id="formSuccessMessage" className="form-success">
                <div className="success-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                  </svg>
                </div>
                <h3>Inquiry Received</h3>
                <p>
                  Thank you for reaching out. Your project brief has been sent directly to my inbox, and I will review your requirements and reply within 24 hours.
                </p>
              </div>
            ) : (
              <form
                id="contactForm"
                className="contact-form"
                onSubmit={handleFormSubmit}
              >
              {formError && (
                <div
                  className="form-error-banner"
                  style={{
                    background: 'rgba(239, 68, 68, 0.1)',
                    border: '1px solid rgba(239, 68, 68, 0.3)',
                    color: '#f87171',
                    padding: '12px 16px',
                    borderRadius: '8px',
                    marginBottom: '16px',
                    fontSize: '14px',
                  }}
                >
                  {formError}
                </div>
              )}
              <div className="form-row">
                <div
                  className="form-group"
                  data-reveal="up"
                  data-reveal-dur="650"
                  data-reveal-delay="80"
                >
                  <label htmlFor="name">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Jane Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div
                  className="form-group"
                  data-reveal="up"
                  data-reveal-dur="650"
                  data-reveal-delay="130"
                >
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="jane@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div
                className="form-group"
                data-reveal="up"
                data-reveal-dur="650"
                data-reveal-delay="180"
              >
                <label htmlFor="budget">Project Budget (₹)</label>
                <input
                  type="number"
                  id="budget"
                  name="budget"
                  min="1"
                  step="1"
                  placeholder="e.g. 15000"
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  required
                />
              </div>

              <div
                className="form-group"
                data-reveal="up"
                data-reveal-dur="650"
                data-reveal-delay="230"
              >
                <label htmlFor="message">Project Overview</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Tell me about your business, what you need and when you'd like to launch..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                ></textarea>
              </div>

              <div
                className="submit-btn-wrap"
                data-reveal="up"
                data-reveal-dur="700"
                data-reveal-delay="280"
              >
                <button
                  type="submit"
                  className="btn btn-light submit-btn"
                  id="submitBtn"
                  disabled={formSubmitting}
                >
                  <span>{formSubmitting ? 'Sending Message...' : 'Send Message'}</span>
                  <svg
                    className="icon-arrow"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <line x1="7" y1="17" x2="17" y2="7"></line>
                    <polyline points="7 7 17 7 17 17"></polyline>
                  </svg>
                </button>
              </div>
            </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
