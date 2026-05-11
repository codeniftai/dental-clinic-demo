import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';
import './Services.css';

const servicesList = [
  { id: 1, title: 'Root Canal Treatment', icon: '🦷', desc: 'Painless RCT using advanced rotary endodontics.' },
  { id: 2, title: 'Dental Implants', icon: '🔩', desc: 'Permanent replacement for missing teeth with premium implants.' },
  { id: 3, title: 'Braces & Orthodontics', icon: '✨', desc: 'Clear aligners and metal braces for perfect alignment.' },
  { id: 4, title: 'Teeth Whitening', icon: '💎', desc: 'Instant brightening for a dazzling, confident smile.' },
  { id: 5, title: 'Fillings', icon: '🛡️', desc: 'Tooth-colored composite restorations for cavities.' },
  { id: 6, title: 'Smile Makeover', icon: '😊', desc: 'Customized cosmetic treatments for a flawless smile.' },
  { id: 7, title: 'Crowns & Bridges', icon: '👑', desc: 'Durable ceramic and zirconia crowns.' },
  { id: 8, title: 'Wisdom Tooth', icon: ' forceps', desc: 'Safe and painless extraction of impacted wisdom teeth.', actualIcon: '⚕️' },
  { id: 9, title: 'Scaling & Cleaning', icon: '🪥', desc: 'Professional deep cleaning to maintain oral hygiene.' },
];

const ServiceCard = ({ service, index }) => {
  const cardRef = useRef(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;
    
    setRotation({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotation({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={cardRef}
      className="service-card glass-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ rotateX: rotation.x, rotateY: rotation.y }}
      style={{ transformPerspective: 1000 }}
    >
      <div className="service-icon-3d">
        <span className="emoji-icon">{service.actualIcon || service.icon}</span>
      </div>
      <h3 className="service-title">{service.title}</h3>
      <p className="service-desc">{service.desc}</p>
      <a href="#appointment" className="service-link">
        Learn More <ArrowRight size={16} />
      </a>
    </motion.div>
  );
};

const Services = () => {
  return (
    <section id="services" className="section services-section">
      <div className="container">
        <div className="section-header text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex-center justify-center gap-2 text-primary font-bold uppercase tracking-wider mb-2"
          >
            <Sparkles size={18} />
            <span>Our Services</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="heading-2 mb-4"
          >
            Comprehensive <span className="text-gradient">Dental Treatments</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="subtitle mx-auto"
          >
            We offer a wide range of specialized treatments using state-of-the-art equipment to ensure you get the best care possible.
          </motion.p>
        </div>

        <div className="services-grid">
          {servicesList.map((service, idx) => (
            <ServiceCard key={service.id} service={service} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
