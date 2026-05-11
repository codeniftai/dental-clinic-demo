import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Phone, Menu, X } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  
  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Meet Doctor', href: '#doctor' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'FAQs', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header 
      className={`navbar ${isScrolled ? 'scrolled' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="container nav-container">
        <div className="logo">
          <span className="logo-text">Elite Dental</span>
          <span className="logo-dot">.</span>
        </div>

        <nav className="desktop-nav">
          <ul>
            {navItems.map((item) => (
              <li key={item.name}>
                <a href={item.href} className="nav-link">
                  {item.name}
                  <span className="nav-underline"></span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <div className="phone-wrapper hidden-mobile">
            <Phone size={18} className="phone-icon" />
            <span className="phone-number">+91 90031 70180</span>
          </div>
          <a href="#appointment" className="btn btn-primary hidden-mobile">
            Book Appointment
          </a>
          
          <button 
            className="mobile-menu-btn hidden-desktop"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
          >
            {isMobileOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileOpen && (
        <motion.div 
          className="mobile-nav"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
        >
          <ul>
            {navItems.map((item) => (
              <li key={item.name}>
                <a 
                  href={item.href} 
                  className="mobile-nav-link"
                  onClick={() => setIsMobileOpen(false)}
                >
                  {item.name}
                </a>
              </li>
            ))}
            <li className="mobile-nav-cta">
              <a href="#appointment" className="btn btn-primary" onClick={() => setIsMobileOpen(false)}>
                Book Appointment
              </a>
            </li>
          </ul>
        </motion.div>
      )}
    </motion.header>
  );
};

export default Navbar;
