import { services } from '../data/services';
import ServiceCard from '../components/ServiceCard';
import CTABand from '../components/CTABand';
import './Services.css';

export default function Services() {
  return (
    <>
      {/* Page Hero */}
      <section className="page-hero section-light" aria-label="Services Practice">
        <div className="container page-hero__inner">
          <span className="eyebrow-badge">Core Practice Areas</span>
          <h1 className="page-hero__title">Our Professional Services</h1>
          <p className="page-hero__subtitle">
            Providing comprehensive financial, accounting, auditing, tax compliance, corporate secretarial, and risk advisory services to corporate and individual clients.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-white services-main" aria-label="Services list">
        <div className="container">
          <div className="services-main__grid">
            {services.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
