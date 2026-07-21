import { motion, AnimatePresence } from 'framer-motion';
import React, { useState } from 'react';
import { FaLinkedin, FaTwitter, FaEnvelope, FaWhatsapp, FaMapMarkerAlt, FaInstagram, FaCalendarAlt } from 'react-icons/fa';
import './SocialFlipButton.css';

const defaultItems = [
  { letter: "C", icon: <FaLinkedin />, label: "LinkedIn", href: "https://www.linkedin.com/in/devender-kodam-aca-981775a4" },
  { letter: "O", icon: <FaTwitter />, label: "Twitter", href: "#" },
  { letter: "N", icon: <FaEnvelope />, label: "Email Us", href: "mailto:info@devenderandco.com" },
  { letter: "T", icon: <FaWhatsapp />, label: "WhatsApp Chat", href: "https://wa.me/919640331188" },
  { letter: "A", icon: <FaMapMarkerAlt />, label: "Office Address", href: "https://maps.google.com/?q=Flat+201,+2nd+Floor,+Saptagiri+Residency,+Old+Patigadda,+Chikoti+Gardens,+Begumpet,+Hyderabad,+Telangana+500016" },
  { letter: "C", icon: <FaInstagram />, label: "Instagram", href: "https://instagram.com/" },
  { letter: "T", icon: <FaCalendarAlt />, label: "Book Consultation", href: "/book-consultation" },
];

const SocialFlipNode = ({
  item,
  index,
  isHovered,
  setTooltipIndex,
  tooltipIndex,
}) => {
  const Wrapper = item.href ? "a" : "div";
  const wrapperProps = item.href
    ? { href: item.href, target: "_blank", rel: "noopener noreferrer" }
    : { onClick: item.onClick };

  return (
    <Wrapper
      {...wrapperProps}
      className="social-flip-item"
      style={{ perspective: "1000px" }}
      onMouseEnter={() => setTooltipIndex(index)}
      onMouseLeave={() => setTooltipIndex(null)}
    >
      <AnimatePresence>
        {isHovered && tooltipIndex === index && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.8, x: "-50%" }}
            animate={{ opacity: 1, y: -45, scale: 1, x: "-50%" }}
            exit={{ opacity: 0, y: 10, scale: 0.8, x: "-50%" }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="social-flip-tooltip"
          >
            {item.label}
            <div className="social-flip-tooltip-arrow" />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        className="social-flip-card-inner"
        initial={false}
        animate={{ rotateY: isHovered ? 180 : 0 }}
        transition={{
          duration: 0.8,
          type: "spring",
          stiffness: 120,
          damping: 15,
          delay: index * 0.08,
        }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Front - Letter */}
        <div
          className="social-flip-front"
          style={{ backfaceVisibility: "hidden" }}
        >
          {item.letter}
        </div>

        {/* Back - Icon */}
        <div
          className="social-flip-back"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          {item.icon}
        </div>
      </motion.div>
    </Wrapper>
  );
};

export default function SocialFlipButton({ items = defaultItems }) {
  const [isHovered, setIsHovered] = useState(false);
  const [tooltipIndex, setTooltipIndex] = useState(null);

  return (
    <div className="social-flip-container">
      <div
        className="social-flip-wrapper"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          setTooltipIndex(null);
        }}
      >
        {/* Border Lines Container - Clipped */}
        <div className="social-flip-borders">
          {/* Animated Top Border Line */}
          <motion.div
            className="social-flip-border-line social-flip-border-line--top"
            animate={{ x: ["-100%", "100%"] }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "linear",
            }}
          />

          {/* Animated Bottom Border Line */}
          <motion.div
            className="social-flip-border-line social-flip-border-line--bottom"
            animate={{ x: ["100%", "-100%"] }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </div>

        {items.map((item, index) => (
          <SocialFlipNode
            key={index}
            item={item}
            index={index}
            isHovered={isHovered}
            setTooltipIndex={setTooltipIndex}
            tooltipIndex={tooltipIndex}
          />
        ))}
      </div>
    </div>
  );
}
