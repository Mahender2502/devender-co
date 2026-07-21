import { Link } from 'react-router-dom';
import { services } from '../data/services';
import SocialFlipButton from './SocialFlipButton';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer__main container">
        {/* Brand */}
        <div className="footer__col footer__col--brand">
          <Link to="/" className="footer__logo">
            <div className="footer__logo-icon">
              <span>D&amp;Co</span>
            </div>
            <div>
              <span className="footer__logo-name">Devender &amp; Co</span>
              <span className="footer__logo-tagline">Chartered Accountants</span>
            </div>
          </Link>
          <p className="footer__description">
            A proficient Chartered Accountant firm in and beyond the accounting world, with a global vision through expertise, precision, and regulatory depth.
          </p>
          <div className="footer__trust-pill">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
            </svg>
            <span>Big-5 Pedigree · ICAI Registered</span>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer__col">
          <h4 className="footer__heading">About Firm</h4>
          <ul className="footer__list">
            <li><Link to="/about" className="footer__link">About Us</Link></li>
            <li><Link to="/about" className="footer__link">Why Devender &amp; Co</Link></li>
            <li><Link to="/about#founder" className="footer__link">Founder Profile</Link></li>
            <li><Link to="/book-consultation" className="footer__link">Book Consultation</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div className="footer__col">
          <h4 className="footer__heading">Services</h4>
          <ul className="footer__list">
            {services.map(service => (
              <li key={service.id}>
                <Link to={`/services/${service.id}`} className="footer__link">
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Resources & Legal */}
        <div className="footer__col">
          <h4 className="footer__heading">Resources</h4>
          <ul className="footer__list">
            <li><Link to="/resources" className="footer__link">Knowledge Hub</Link></li>
            <li><Link to="/resources" className="footer__link">Compliance Calendar</Link></li>
          </ul>
          <h4 className="footer__heading footer__heading--mt">Legal</h4>
          <ul className="footer__list">
            <li><Link to="/privacy-policy" className="footer__link">Privacy Policy</Link></li>
            <li><Link to="/terms" className="footer__link">Terms &amp; Conditions</Link></li>
            <li><Link to="/disclaimer" className="footer__link">ICAI Disclaimer</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer__col">
          <h4 className="footer__heading">Contact Office</h4>
          <address className="footer__address">
            <div className="footer__contact-item">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              <span>Flat 201, 2nd Floor, Saptagiri Residency, Old Patigadda, Chikoti Gardens, Begumpet, Hyderabad, Telangana 500016</span>
            </div>
            <div className="footer__contact-item">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
              <a href="tel:+919640331188">+91 9640331188</a>
            </div>
            <div className="footer__contact-item">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
              <a href="mailto:info@devenderandco.com">info@devenderandco.com</a>
            </div>
          </address>
          <SocialFlipButton />
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>&copy; {currentYear} Devender and Co. All rights reserved. Registered Chartered Accountant Firm in Hyderabad, India.</p>
        </div>
      </div>
    </footer>
  );
}
