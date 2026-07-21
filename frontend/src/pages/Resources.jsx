import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Resources.css';

const categories = [
  { id: 'all', label: 'All Knowledge' },
  { id: 'income-tax', label: 'Income Tax' },
  { id: 'gst', label: 'GST & Indirect Tax' },
  { id: 'company-law', label: 'Company Law' },
  { id: 'compliance', label: 'Compliance Deadlines' }
];

export default function Resources() {
  const [activeCategory, setActiveCategory] = useState('all');

  return (
    <>
      {/* Page Hero */}
      <section className="page-hero section-light" aria-label="Knowledge Hub & Resources">
        <div className="container page-hero__inner">
          <span className="eyebrow-badge">Knowledge Hub</span>
          <h1 className="page-hero__title">Taxation &amp; Regulatory Resources</h1>
          <p className="page-hero__subtitle">
            Stay updated with expert regulatory insights, statutory compliance updates, and analytical guidance from Devender and Co.
          </p>
        </div>
      </section>

      {/* Resources Content */}
      <section className="resources section-white" aria-label="Resource Listing">
        <div className="container">
          {/* Category Tabs */}
          <div className="resources__tabs" role="tablist">
            {categories.map(cat => (
              <button
                key={cat.id}
                className={`resources__tab ${activeCategory === cat.id ? 'resources__tab--active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
                role="tab"
                aria-selected={activeCategory === cat.id}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Coming Soon Card */}
          <div className="resources__card">
            <div className="resources__icon-wrapper">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
              </svg>
            </div>
            <h2>Knowledge Hub Under Curation</h2>
            <p>
              Our team of Chartered Accountants is currently curating practical articles, statutory compliance checklists, and due date trackers covering Income Tax, GST, MCA Corporate Law, and FEMA regulations.
            </p>
            <p className="resources__note">
              Have an immediate regulatory query or tax clarification? Contact our office for direct advisory.
            </p>
            <Link to="/contact" className="btn btn-primary">
              Contact Advisory Team
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
