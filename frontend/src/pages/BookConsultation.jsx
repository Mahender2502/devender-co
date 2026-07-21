import { useState } from 'react';
import { services } from '../data/services';
import Stepper, { Step } from '../components/Stepper';
import './BookConsultation.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function BookConsultation() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    preferredDate: '',
    consultationMode: 'video',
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
      const response = await fetch(`${API_URL}/api/consultation`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (data.success) {
        setStatus({ type: 'success', message: data.message });
        setFormData({ name: '', email: '', phone: '', service: '', preferredDate: '', consultationMode: 'video', message: '' });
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
      <section className="page-hero section-light" aria-label="Book a Consultation">
        <div className="container page-hero__inner">
          <span className="eyebrow-badge">Schedule Meeting</span>
          <h1 className="page-hero__title">Book a Professional Consultation</h1>
          <p className="page-hero__subtitle">
            Speak directly with Managing Partner Devender Kodam, ACA. Fill in your details below and our team will confirm your consultation appointment.
          </p>
        </div>
      </section>

      {/* Form Section */}
      <section className="consultation section-white" aria-label="Consultation Booking Form">
        <div className="container">
          <div className="consultation__grid">
            <form className="consultation__form" onSubmit={handleSubmit} noValidate>
              <div className="consultation__form-header">
                <h2>Consultation Request Form</h2>
                <p>Fields marked with <span className="required">*</span> are required.</p>
              </div>

              <div className="consultation__form-row">
                <div className="form-group">
                  <label htmlFor="consult-name">Full Name <span className="required">*</span></label>
                  <input
                    type="text"
                    id="consult-name"
                    name="name"
                    className="form-input"
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="consult-email">Email Address <span className="required">*</span></label>
                  <input
                    type="email"
                    id="consult-email"
                    name="email"
                    className="form-input"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="consultation__form-row">
                <div className="form-group">
                  <label htmlFor="consult-phone">Phone Number <span className="required">*</span></label>
                  <input
                    type="tel"
                    id="consult-phone"
                    name="phone"
                    className="form-input"
                    placeholder="+91 XXXXXXXXXX"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="consult-service">Service Required <span className="required">*</span></label>
                  <select
                    id="consult-service"
                    name="service"
                    className="form-select"
                    value={formData.service}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a service domain</option>
                    {services.map(s => (
                      <option key={s.id} value={s.title}>{s.title}</option>
                    ))}
                    <option value="Other">Other / General Advisory</option>
                  </select>
                </div>
              </div>

              <div className="consultation__form-row">
                <div className="form-group">
                  <label htmlFor="consult-date">Preferred Date &amp; Time</label>
                  <input
                    type="datetime-local"
                    id="consult-date"
                    name="preferredDate"
                    className="form-input"
                    value={formData.preferredDate}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label>Consultation Mode</label>
                  <div className="consultation__radio-group">
                    <label className="consultation__radio">
                      <input
                        type="radio"
                        name="consultationMode"
                        value="video"
                        checked={formData.consultationMode === 'video'}
                        onChange={handleChange}
                      />
                      <span className="consultation__radio-custom"></span>
                      Video Call (Google Meet / Zoom)
                    </label>
                    <label className="consultation__radio">
                      <input
                        type="radio"
                        name="consultationMode"
                        value="phone"
                        checked={formData.consultationMode === 'phone'}
                        onChange={handleChange}
                      />
                      <span className="consultation__radio-custom"></span>
                      Phone Call
                    </label>
                    <label className="consultation__radio">
                      <input
                        type="radio"
                        name="consultationMode"
                        value="office"
                        checked={formData.consultationMode === 'office'}
                        onChange={handleChange}
                      />
                      <span className="consultation__radio-custom"></span>
                      Office Meeting (Begumpet, Hyderabad)
                    </label>
                  </div>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="consult-message">Message / Context</label>
                <textarea
                  id="consult-message"
                  name="message"
                  className="form-textarea"
                  placeholder="Tell us about your accounting, tax, or advisory needs..."
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                ></textarea>
              </div>

              {status.message && (
                <div className={`consultation__status consultation__status--${status.type}`} role="alert">
                  {status.message}
                </div>
              )}

              <button type="submit" className="btn btn-primary consultation__submit" disabled={isSubmitting}>
                {isSubmitting ? 'Submitting Request...' : 'Request Consultation'}
              </button>
            </form>

            {/* Sidebar */}
            <aside className="consultation__info">
              <div className="consultation__info-card">
                <h3>Process &amp; Steps</h3>
                <div style={{ marginTop: '1.25rem' }}>
                  <Stepper
                    activeStep={status.type === 'success' ? 2 : 1}
                    hideNavButtons={true}
                  >
                    <Step>
                      <h4>1. Submit Form</h4>
                      <p>Provide your details, select your preferred practice area, and choose a convenient consultation mode.</p>
                    </Step>
                    <Step>
                      <h4>2. Confirmation</h4>
                      <p>Our office reviews the request and contacts you within 24 hours to confirm your meeting slot.</p>
                    </Step>
                    <Step>
                      <h4>3. Expert Session</h4>
                      <p>Connect directly with Managing Partner Devender Kodam, ACA for customized, actionable advisory.</p>
                    </Step>
                  </Stepper>
                </div>
              </div>

              <div className="consultation__info-card">
                <h3>Direct Contact</h3>
                <div className="consultation__direct-contact">
                  <a href="tel:+919640331188">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                    </svg>
                    +91 9640331188
                  </a>
                  <a href="mailto:info@devenderandco.com">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                      <polyline points="22,6 12,13 2,6"></polyline>
                    </svg>
                    info@devenderandco.com
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
