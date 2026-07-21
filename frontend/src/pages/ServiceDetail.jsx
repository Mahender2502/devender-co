import { useParams, Link, Navigate } from 'react-router-dom';
import { services } from '../data/services';
import CTABand from '../components/CTABand';
import './ServiceDetail.css';

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = services.find(s => s.id === slug);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const currentIndex = services.indexOf(service);
  const prevService = currentIndex > 0 ? services[currentIndex - 1] : null;
  const nextService = currentIndex < services.length - 1 ? services[currentIndex + 1] : null;

  return (
    <>
      {/* Page Hero */}
      <section className="page-hero section-light" aria-label="Service Domain Detail">
        <div className="container page-hero__inner">
          <Link to="/services" className="service-detail__back">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
            Back to All Services
          </Link>
          <span className="eyebrow-badge">Practice Domain</span>
          <h1 className="page-hero__title">{service.title}</h1>
          <p className="page-hero__subtitle">{service.shortDescription}</p>
        </div>
      </section>

      {/* Service Content */}
      <section className="service-detail section-white" aria-label="Detailed scope of service">
        <div className="container">
          <div className="service-detail__grid">
            <div className="service-detail__main">
              <div className="service-detail__card">
                <h2>Practice Overview</h2>
                <p>{service.description}</p>

                <div className="service-detail__offerings">
                  <h3>Scope of Work &amp; Offerings</h3>
                  <ul className="service-detail__list">
                    {service.offerings.map((offering, index) => (
                      <li key={index} className="service-detail__list-item">
                        <div className="service-detail__check-icon">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg>
                        </div>
                        <span>{offering}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="service-detail__cta-row">
                  <Link to="/book-consultation" className="btn btn-primary">
                    Talk to an Expert Partner
                  </Link>
                  <Link to="/contact" className="btn btn-outline">
                    Contact Office
                  </Link>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="service-detail__sidebar">
              <div className="service-detail__sidebar-card">
                <h3>Schedule Consultation</h3>
                <p>Discuss your specific {service.title.toLowerCase()} requirements with Devender Kodam, ACA.</p>
                <Link to="/book-consultation" className="btn btn-primary" style={{ width: '100%' }}>
                  Book Consultation
                </Link>
              </div>

              <div className="service-detail__sidebar-card">
                <h3>Office Contacts</h3>
                <div className="service-detail__sidebar-contact">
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

              {/* Related Services */}
              <div className="service-detail__sidebar-card">
                <h3>Other Practice Areas</h3>
                <ul className="service-detail__other-services">
                  {services.filter(s => s.id !== service.id).map(s => (
                    <li key={s.id}>
                      <Link to={`/services/${s.id}`}>{s.title}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>

          {/* Navigation */}
          {(prevService || nextService) && (
            <div className="service-detail__nav">
              {prevService ? (
                <Link to={`/services/${prevService.id}`} className="service-detail__nav-link">
                  <span className="service-detail__nav-label">&larr; Previous Service</span>
                  <span className="service-detail__nav-title">{prevService.title}</span>
                </Link>
              ) : <div />}
              {nextService ? (
                <Link to={`/services/${nextService.id}`} className="service-detail__nav-link service-detail__nav-link--next">
                  <span className="service-detail__nav-label">Next Service &rarr;</span>
                  <span className="service-detail__nav-title">{nextService.title}</span>
                </Link>
              ) : <div />}
            </div>
          )}
        </div>
      </section>

      <CTABand />
    </>
  );
}
