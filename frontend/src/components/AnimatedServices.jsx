import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { services } from '../data/services';
import './AnimatedServices.css';

export default function AnimatedServices({ items = services, autoplay = true }) {
  const [active, setActive] = useState(0);

  const handleNext = useCallback(() => {
    setActive((prev) => (prev + 1) % items.length);
  }, [items.length]);

  const handlePrev = () => {
    setActive((prev) => (prev - 1 + items.length) % items.length);
  };

  const isActive = (index) => index === active;

  useEffect(() => {
    if (autoplay) {
      const interval = setInterval(handleNext, 6000);
      return () => clearInterval(interval);
    }
  }, [autoplay, handleNext]);

  const randomRotateY = (index) => {
    const rotations = [-6, 6, -3, 5, -8, 4, -5];
    return rotations[index % rotations.length];
  };

  const currentService = items[active];

  return (
    <div className="animated-services">
      <div className="animated-services__container">
        {/* Left Stacked Image Visual */}
        <div className="animated-services__visual">
          <div className="animated-services__image-stack">
            <AnimatePresence>
              {items.map((service, index) => (
                <motion.div
                  key={service.id}
                  initial={{
                    opacity: 0,
                    scale: 0.9,
                    z: -100,
                    rotate: randomRotateY(index),
                  }}
                  animate={{
                    opacity: isActive(index) ? 1 : 0.6,
                    scale: isActive(index) ? 1 : 0.92 - index * 0.02,
                    z: isActive(index) ? 0 : -100,
                    rotate: isActive(index) ? 0 : randomRotateY(index),
                    zIndex: isActive(index) ? 20 : items.length - index,
                    y: isActive(index) ? [0, -4, 0] : 0,
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.88,
                    z: -100,
                    rotate: randomRotateY(index),
                  }}
                  transition={{
                    duration: 0.5,
                    ease: [0.4, 0, 0.2, 1],
                  }}
                  className={`animated-services__card-wrapper ${
                    isActive(index) ? 'animated-services__card-wrapper--active' : ''
                  }`}
                >
                  <img
                    src={service.image}
                    alt={service.title}
                    className="animated-services__image"
                    loading="lazy"
                  />
                  <div className="animated-services__card-overlay">
                    <span className="animated-services__card-tag">Practice 0{index + 1}</span>
                    <h4 className="animated-services__card-title">{service.title}</h4>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Right Content Details */}
        <div className="animated-services__content">
          <div className="animated-services__eyebrow-row">
            <span className="eyebrow-badge">
              Practice Area 0{active + 1} of 0{items.length}
            </span>
            <span className="animated-services__category-tag">Chartered Accountant Services</span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentService.id}
              initial={{
                y: 15,
                opacity: 0,
              }}
              animate={{
                y: 0,
                opacity: 1,
              }}
              exit={{
                y: -15,
                opacity: 0,
              }}
              transition={{
                duration: 0.35,
                ease: 'easeInOut',
              }}
            >
              <h3 className="animated-services__title">{currentService.title}</h3>
              <p className="animated-services__description">{currentService.shortDescription}</p>

              {/* Offerings Highlights */}
              <div className="animated-services__offerings">
                <h5 className="animated-services__offerings-heading">Key Scope of Service:</h5>
                <ul className="animated-services__offerings-list">
                  {currentService.offerings.slice(0, 4).map((offering, idx) => (
                    <li key={idx} className="animated-services__offering-item">
                      <CheckCircle2 className="animated-services__check-icon" size={16} />
                      <span>{offering}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Actions & Navigation Controls */}
              <div className="animated-services__footer">
                <Link
                  to={`/services/${currentService.id}`}
                  className="btn btn-primary animated-services__cta-btn"
                >
                  Explore Practice Detail
                  <ArrowUpRight size={18} />
                </Link>

                <div className="animated-services__nav-buttons">
                  <button
                    onClick={handlePrev}
                    className="animated-services__nav-btn"
                    aria-label="Previous service"
                  >
                    <ArrowLeft size={20} />
                  </button>
                  <button
                    onClick={handleNext}
                    className="animated-services__nav-btn"
                    aria-label="Next service"
                  >
                    <ArrowRight size={20} />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
