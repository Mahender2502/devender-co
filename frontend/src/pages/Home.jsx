import { Link } from 'react-router-dom';
import AnimatedServices from '../components/AnimatedServices';
import CTABand from '../components/CTABand';
import './Home.css';

export default function Home() {
  return (
    <>
      {/* 1. HERO SECTION — Dark Forest Green #16352F */}
      <section className="hero section-dark-forest" aria-label="Hero">
        <div className="hero__bg-grid" aria-hidden="true"></div>
        <div className="container hero__container">
          {/* Left Column */}
          <div className="hero__content animate-fade-in-up">
            <span className="eyebrow-badge eyebrow-badge--dark">
              Hyderabad · Chartered Accountants
            </span>

            <h1 className="hero__title">
              Clarity in Finance.<br />
              Confidence in Every Decision.
            </h1>

            <p className="hero__description">
              Expert accounting, taxation, audit, and business advisory solutions designed to help individuals and businesses navigate financial complexity with confidence.
            </p>

            <div className="hero__actions">
              <Link to="/book-consultation" className="btn btn-primary">
                Book a Consultation
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </Link>
              <Link to="/services" className="btn btn-outline-dark">
                Explore Our Services
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="hero__trust-bar">
              <div className="hero__trust-item">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                <span>Big-5 Pedigree</span>
              </div>
              <div className="hero__trust-item">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                <span>Single Point of Contact (SPOC)</span>
              </div>
              <div className="hero__trust-item">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                <span>100% ICAI Compliant</span>
              </div>
            </div>
          </div>

          {/* Right Column: Pure White Information Card for High Contrast */}
          <div className="hero__visual">
            <div className="hero__composition">
              <div className="hero__white-card">
                <div className="hero__card-top">
                  <div className="hero__card-icon-badge">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
                      <path d="M2 17l10 5 10-5"></path>
                      <path d="M2 12l10 5 10-5"></path>
                    </svg>
                  </div>
                  <div>
                    <span className="hero__card-subtitle">Chartered Accountants</span>
                    <h3 className="hero__card-title">Devender &amp; Co</h3>
                  </div>
                </div>

                <div className="hero__card-divider"></div>

                <div className="hero__card-pills">
                  <div className="hero__pill">
                    <span className="hero__pill-dot"></span>
                    Audit &amp; Assurance
                  </div>
                  <div className="hero__pill">
                    <span className="hero__pill-dot"></span>
                    Direct &amp; Indirect Tax
                  </div>
                  <div className="hero__pill">
                    <span className="hero__pill-dot"></span>
                    Business Valuation
                  </div>
                  <div className="hero__pill">
                    <span className="hero__pill-dot"></span>
                    Corporate Laws
                  </div>
                </div>

                <div className="hero__spoc-box">
                  <div className="hero__spoc-avatar">DK</div>
                  <div>
                    <strong>Devender Kodam, ACA</strong>
                    <p>Managing Partner &amp; SPOC for all engagements</p>
                  </div>
                </div>
              </div>

              {/* Decorative Soft Accent */}
              <div className="hero__accent-shape" aria-hidden="true"></div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SERVICES SHOWCASE — Aceternity Stacked Animated Services */}
      <section className="services-overview section-white" aria-label="Our Core Practice Showcase">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow-badge">Core Practice Areas</span>
            <h2 className="section-header__title">Our Services</h2>
            <p className="section-header__subtitle">
              Comprehensive financial and advisory services across the entire spectrum of accounting, taxation, and regulatory domains.
            </p>
          </div>

          {/* Animated Services Component */}
          <AnimatedServices />

          {/* View All Services Link */}
          <div className="services-overview__view-all">
            <Link to="/services" className="services-overview__link-sm">
              View Full Practice Index
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE US — #E6F2DD Light Background */}
      <section className="why-us section-light" aria-label="Why Choose Devender and Co">
        <div className="container">
          <div className="why-us__split">
            <div className="why-us__left">
              <span className="eyebrow-badge">The Firm Advantage</span>
              <h2>Why Leading Enterprises Choose Devender &amp; Co</h2>
              <p>
                We blend international accounting standards with deep Indian regulatory mastery. Operating under a single-point-of-contact (SPOC) model, our clients enjoy direct partner oversight on every audit, tax filing, and advisory engagement.
              </p>
              <div className="why-us__accent-line"></div>
            </div>

            <div className="why-us__right">
              <div className="why-us__card">
                <div className="why-us__card-num">01</div>
                <div>
                  <h3>Big-5 Pedigree</h3>
                  <p>Our founder brings extensive experience from one of the Big 5 accounting firms, ensuring unmatched diligence.</p>
                </div>
              </div>

              <div className="why-us__card">
                <div className="why-us__card-num">02</div>
                <div>
                  <h3>Multi-Disciplinary Depth</h3>
                  <p>Complete domain coverage across Bookkeeping, Audit, Direct Tax, GST, Corporate Laws, and Business Valuation.</p>
                </div>
              </div>

              <div className="why-us__card">
                <div className="why-us__card-num">03</div>
                <div>
                  <h3>Single Point of Contact</h3>
                  <p>Managing Partner Devender Kodam, ACA directly supervises all client relationships for prompt, transparent advisory.</p>
                </div>
              </div>

              <div className="why-us__card">
                <div className="why-us__card-num">04</div>
                <div>
                  <h3>Regulatory Depth</h3>
                  <p>Mastery of Income Tax Act, GST laws, Companies Act regulations, FEMA guidelines, and auditing standards.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. EXPERTISE / STATISTICS SECTION — Dark Forest Green #16352F */}
      <section className="stats-bar section-dark-forest" aria-label="Credibility Statistics">
        <div className="container">
          <div className="stats-bar__grid">
            <div className="stats-bar__item">
              <span className="stats-bar__number">10+</span>
              <span className="stats-bar__label">Years Professional Experience</span>
            </div>
            <div className="stats-bar__divider"></div>
            <div className="stats-bar__item">
              <span className="stats-bar__number">500+</span>
              <span className="stats-bar__label">Clients &amp; Businesses Served</span>
            </div>
            <div className="stats-bar__divider"></div>
            <div className="stats-bar__item">
              <span className="stats-bar__number">15+</span>
              <span className="stats-bar__label">Industry Domains Covered</span>
            </div>
            <div className="stats-bar__divider"></div>
            <div className="stats-bar__item">
              <span className="stats-bar__number">7</span>
              <span className="stats-bar__label">Core Advisory Practice Areas</span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. ABOUT SECTION — #FFFFFF White Background */}
      <section className="about-editorial section-white" aria-label="About the Firm">
        <div className="container">
          <div className="about-editorial__inner">
            <div className="about-editorial__meta">
              <span className="eyebrow-badge">About Devender &amp; Co</span>
              <h2>A Proficient CA Firm with Global Vision</h2>
            </div>

            <div className="about-editorial__content">
              <p className="about-editorial__lead">
                Devender and Co is a premier Chartered Accountant firm based in Begumpet, Hyderabad. We deliver comprehensive financial, tax, and regulatory solutions designed to accelerate business stability and strategic growth.
              </p>
              <p>
                As Managing Partner, <strong>Devender Kodam, ACA</strong> brings extensive experience executing complex financial challenges across regulatory domains — Accounting, Auditing, Taxation, and Corporate Laws — along with deep expertise in Business Valuation, Debt Syndication, and Private Equity Advisory.
              </p>

              <div className="about-editorial__quote">
                <p>"Our mission is to provide total clarity in finance so that every decision you make is backed by regulatory precision and strategic confidence."</p>
                <span>— Devender Kodam, ACA (Founder &amp; Managing Partner)</span>
              </div>

              <Link to="/about" className="btn btn-outline">
                Learn More About Our Firm &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CONSULTATION CTA BAND — #659287 Medium Green */}
      <CTABand />
    </>
  );
}
