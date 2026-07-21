import { useState } from 'react';
import { services } from '../data/services';
import './Contact.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (data.success) {
        setStatus({ type: 'success', message: data.message });
        setFormData({ name: '', email: '', phone: '', service: '', message: '' });
      } else {
        setStatus({ type: 'error', message: data.error });
      }
    } catch {
      setStatus({ type: 'error', message: 'Something went wrong. Please try again or contact us directly.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Page Hero */}
      <section className="page-hero section-light" aria-label="Contact Devender and Co">
        <div className="container page-hero__inner">
          <span className="eyebrow-badge">Connect With Us</span>
          <h1 className="page-hero__title">Contact Office &amp; Location</h1>
          <p className="page-hero__subtitle">
            Have a question regarding statutory audit, tax planning, GST, or business advisory? Get in touch with our Begumpet, Hyderabad team.
          </p>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="contact section-white" aria-label="Contact Details and Form">
        <div className="container">
          <div className="contact__grid">
            {/* Info Column */}
            <div className="contact__info">
              <span className="eyebrow-badge">Begumpet, Hyderabad</span>
              <h2 className="contact__title">We're Ready to Assist You</h2>
              <p className="contact__intro">
                Schedule a consultation or send us an inquiry. Managing Partner Devender Kodam, ACA acts as the single point of contact for all engagements.
              </p>

              <div className="contact__cards">
                <div className="contact__card">
                  <div className="contact__card-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                      <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                  </div>
                  <div>
                    <h3>Registered Office Address</h3>
                    <p>Flat 201, 2nd Floor, Saptagiri Residency, Old Patigadda, Chikoti Gardens, Begumpet, Hyderabad, Telangana 500016</p>
                  </div>
                </div>

                <div className="contact__card">
                  <div className="contact__card-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                    </svg>
                  </div>
                  <div>
                    <h3>Telephone / Direct Line</h3>
                    <p><a href="tel:+919640331188">+91 9640331188</a></p>
                  </div>
                </div>

                <div className="contact__card">
                  <div className="contact__card-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                      <polyline points="22,6 12,13 2,6"></polyline>
                    </svg>
                  </div>
                  <div>
                    <h3>Official Email</h3>
                    <p><a href="mailto:info@devenderandco.com">info@devenderandco.com</a></p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form Column */}
            <div className="contact__form-wrapper">
              <form className="contact__form" onSubmit={handleSubmit} noValidate>
                <div className="contact__form-header">
                  <h3>Send Us a Direct Message</h3>
                  <p>We respond to all professional inquiries within 24 hours.</p>
                </div>

                <div className="form-group">
                  <label htmlFor="contact-name">Full Name <span className="required">*</span></label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    className="form-input"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-email">Email Address <span className="required">*</span></label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    className="form-input"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-phone">Phone Number</label>
                  <input
                    type="tel"
                    id="contact-phone"
                    name="phone"
                    className="form-input"
                    placeholder="+91 XXXXXXXXXX"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-service">Service Domain</label>
                  <select
                    id="contact-service"
                    name="service"
                    className="form-select"
                    value={formData.service}
                    onChange={handleChange}
                  >
                    <option value="">Select a service (optional)</option>
                    {services.map(s => (
                      <option key={s.id} value={s.title}>{s.title}</option>
                    ))}
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="contact-message">Message <span className="required">*</span></label>
                  <textarea
                    id="contact-message"
                    name="message"
                    className="form-textarea"
                    placeholder="How can Devender and Co assist your business?"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="4"
                  ></textarea>
                </div>

                {status.message && (
                  <div className={`contact__status contact__status--${status.type}`} role="alert">
                    {status.message}
                  </div>
                )}

                <button type="submit" className="btn btn-primary contact__submit" disabled={isSubmitting}>
                  {isSubmitting ? 'Sending Message...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>

          {/* Map */}
          <div className="contact__map-section">
            <div className="section-header" style={{ marginBottom: 'var(--space-xl)', textAlign: 'left' }}>
              <span className="eyebrow-badge">Office Location</span>
              <h2>Find Us in Begumpet</h2>
            </div>
            <div className="contact__map-container">
              <iframe
                title="Devender and Co Office Location Map"
                src="https://maps.google.com/maps?q=Old%20Patigadda,%20Chikoti%20Gardens,%20Begumpet,%20Hyderabad,%20Telangana%20500016&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="420"
                style={{ border: 0, borderRadius: 'var(--radius-lg)' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
