import { Link } from 'react-router-dom';
import CTABand from '../components/CTABand';
import './About.css';

export default function About() {
  return (
    <>
      {/* Page Hero */}
      <section className="page-hero section-light" aria-label="About Devender and Co">
        <div className="container page-hero__inner">
          <span className="eyebrow-badge">Firm Profile</span>
          <h1 className="page-hero__title">Why Devender &amp; Co</h1>
          <p className="page-hero__subtitle">
            A proficient Chartered Accountant firm in Hyderabad operating with a global vision through expertise, precision, and partner-led commitment.
          </p>
        </div>
      </section>

      {/* Editorial Overview */}
      <section className="about-intro section-white">
        <div className="container">
          <div className="about-intro__grid">
            <div className="about-intro__content">
              <span className="eyebrow-badge">Our Vision</span>
              <h2>Clarity &amp; Stability in Modern Corporate Finance</h2>
              <p className="about-intro__lead">
                Devender and Co is a premier Chartered Accountant firm headquartered in Begumpet, Hyderabad. We deliver end-to-end accounting, auditing, taxation, corporate laws, business valuation, and financial advisory services.
              </p>
              <p>
                Founded on Big-5 firm standards, we bridge complex statutory frameworks with practical business insights. Whether serving fast-growing startups, established corporate enterprises, or HNI individuals, we act as a single point of contact (SPOC) for all financial engagements.
              </p>
              <p>
                Our vision is to provide total financial oversight that empowers clients to operate with complete compliance and strategic confidence.
              </p>
            </div>

            <div className="about-intro__pillars">
              <div className="about-pillar-card">
                <div className="about-pillar-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                  </svg>
                </div>
                <div>
                  <h4>Integrity &amp; Compliance</h4>
                  <p>Strict adherence to ICAI ethical guidelines, accounting standards, and statutory codes.</p>
                </div>
              </div>

              <div className="about-pillar-card">
                <div className="about-pillar-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 6 12 12 16 14"></polyline>
                  </svg>
                </div>
                <div>
                  <h4>Precision Execution</h4>
                  <p>Meticulous attention to detail in financial reporting, tax filings, and valuation modeling.</p>
                </div>
              </div>

              <div className="about-pillar-card">
                <div className="about-pillar-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                    <circle cx="9" cy="7" r="4"></circle>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                  </svg>
                </div>
                <div>
                  <h4>Client-First SPOC Model</h4>
                  <p>Direct partner involvement ensuring prompt communication and single-window resolution.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Profile */}
      <section id="founder" className="founder-profile section-light" aria-label="Founder Profile">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow-badge">Leadership</span>
            <h2 className="section-header__title">Managing Partner Profile</h2>
            <p className="section-header__subtitle">
              Qualified Chartered Accountant leading all client engagements and advisory practices.
            </p>
          </div>

          <div className="founder-profile__card">
            <div className="founder-profile__sidebar">
              <div className="founder-profile__photo-circle">
                <span>DK</span>
              </div>
              <h3 className="founder-profile__name">Devender Kodam, ACA</h3>
              <p className="founder-profile__role">Founder &amp; Managing Partner</p>

              <div className="founder-profile__facts">
                <div className="founder-profile__fact">
                  <span className="founder-profile__fact-label">Qualification</span>
                  <span className="founder-profile__fact-val">ACA (Chartered Accountant)</span>
                </div>
                <div className="founder-profile__fact">
                  <span className="founder-profile__fact-label">Background</span>
                  <span className="founder-profile__fact-val">Big 5 Accounting Firm</span>
                </div>
                <div className="founder-profile__fact">
                  <span className="founder-profile__fact-label">Engagement</span>
                  <span className="founder-profile__fact-val">SPOC for all client services</span>
                </div>
              </div>
            </div>

            <div className="founder-profile__body">
              <div className="founder-profile__section">
                <h3>Professional Background</h3>
                <p>
                  Devender Kodam, ACA is a qualified Chartered Accountant with hands-on experience at one of the Big 5 accounting firms. His expertise spans bookkeeping, financial accounting, auditing, taxation, and business valuation across multiple industry sectors.
                </p>
                <p>
                  As Managing Partner, he brings extensive experience executing complex financial challenges across regulatory domains — Accounting, Auditing, Taxation, and Corporate Laws — along with deep expertise in Business Valuation, Debt Syndication, and Private Equity Advisory.
                </p>
              </div>

              <div className="founder-profile__section">
                <h3>Areas of Core Expertise</h3>
                <div className="founder-profile__tags">
                  <span className="founder-profile__tag">Statutory Audit</span>
                  <span className="founder-profile__tag">Internal Audit</span>
                  <span className="founder-profile__tag">Direct Taxation</span>
                  <span className="founder-profile__tag">International Tax &amp; Transfer Pricing</span>
                  <span className="founder-profile__tag">GST &amp; Customs</span>
                  <span className="founder-profile__tag">Corporate Laws &amp; Secretarial</span>
                  <span className="founder-profile__tag">Business Valuation</span>
                  <span className="founder-profile__tag">Debt Syndication</span>
                  <span className="founder-profile__tag">Private Equity Advisory</span>
                </div>
              </div>

              <div className="founder-profile__section">
                <h3>The SPOC Commitment</h3>
                <p>
                  Devender acts as the single point of contact for all client engagements across Accounting, Audit, Assurance, Advisory, and Tax services. This ensures unified oversight, strict quality control, and seamless client communication.
                </p>
              </div>

              <div className="founder-profile__cta-row">
                <Link to="/book-consultation" className="btn btn-primary">
                  Schedule Meeting with Founder
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
