import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { services } from '../data/services';
import './Navbar.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setServicesOpen(false);
  }, [location]);

  const isActive = (path) => location.pathname === path;
  const isServiceActive = () => location.pathname.startsWith('/services');

  return (
    <header className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__container container">
        {/* Logo */}
        <Link to="/" className="navbar__logo" aria-label="Devender and Co Chartered Accountants">
          <div className="navbar__logo-icon">
            <span>D&amp;Co</span>
          </div>
          <div className="navbar__logo-text">
            <span className="navbar__logo-name">Devender &amp; Co</span>
            <span className="navbar__logo-tagline">Chartered Accountants</span>
          </div>
        </Link>

        {/* Mobile Toggle */}
        <button
          className={`navbar__toggle ${isOpen ? 'navbar__toggle--active' : ''}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Menu Links */}
        <nav className={`navbar__menu ${isOpen ? 'navbar__menu--open' : ''}`} aria-label="Main Navigation">
          <ul className="navbar__list">
            <li className="navbar__item">
              <Link to="/" className={`navbar__link ${isActive('/') ? 'navbar__link--active' : ''}`}>
                Home
              </Link>
            </li>
            <li className="navbar__item">
              <Link to="/about" className={`navbar__link ${isActive('/about') ? 'navbar__link--active' : ''}`}>
                Why Devender &amp; Co
              </Link>
            </li>
            <li
              className="navbar__item navbar__item--dropdown"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                className={`navbar__link navbar__link--dropdown ${isServiceActive() ? 'navbar__link--active' : ''}`}
                onClick={() => setServicesOpen(!servicesOpen)}
                aria-expanded={servicesOpen}
                aria-haspopup="true"
              >
                Services
                <svg className={`navbar__chevron ${servicesOpen ? 'navbar__chevron--open' : ''}`} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </button>

              <div className={`navbar__dropdown ${servicesOpen ? 'navbar__dropdown--open' : ''}`}>
                <div className="navbar__dropdown-header">
                  <span className="navbar__dropdown-title">Our Practice Areas</span>
                  <Link to="/services" className="navbar__dropdown-all">
                    View All Services &rarr;
                  </Link>
                </div>
                <div className="navbar__dropdown-grid">
                  {services.map(service => (
                    <Link
                      key={service.id}
                      to={`/services/${service.id}`}
                      className={`navbar__dropdown-item ${isActive(`/services/${service.id}`) ? 'navbar__dropdown-item--active' : ''}`}
                    >
                      <span className="navbar__dropdown-item-title">{service.title}</span>
                      <span className="navbar__dropdown-item-desc">{service.shortDescription.substring(0, 58)}...</span>
                    </Link>
                  ))}
                </div>
              </div>
            </li>
            <li className="navbar__item">
              <Link to="/resources" className={`navbar__link ${isActive('/resources') ? 'navbar__link--active' : ''}`}>
                Resources
              </Link>
            </li>
            <li className="navbar__item">
              <Link to="/contact" className={`navbar__link ${isActive('/contact') ? 'navbar__link--active' : ''}`}>
                Contact Us
              </Link>
            </li>
          </ul>

          <div className="navbar__actions">
            <Link to="/book-consultation" className="btn btn-primary navbar__cta">
              Book Consultation
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
