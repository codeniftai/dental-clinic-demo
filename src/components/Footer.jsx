import React from 'react';
import { Share2, Camera, MessageCircle, MapPin, Phone, Mail, ArrowUp } from 'lucide-react';
import { motion } from 'framer-motion';
import './Footer.css';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="footer mesh-bg-dark">
      <div className="container">
        <div className="footer-grid">
          {/* Clinic Info */}
          <div className="footer-col">
            <div className="logo mb-6 text-white">
              <span className="logo-text">Elite Dental</span>
              <span className="logo-dot">.</span>
            </div>
            <p className="footer-desc">
              Providing painless, affordable, specialized dental treatments with 17+ years of expertise. Your smile is our priority.
            </p>
            <div className="social-links mt-6">
              <a href="#" className="social-link"><Share2 size={20} /></a>
              <a href="#" className="social-link"><Camera size={20} /></a>
              <a href="#" className="social-link"><MessageCircle size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#doctor">Meet the Doctor</a></li>
              <li><a href="#testimonials">Testimonials</a></li>
              <li><a href="#gallery">Gallery</a></li>
              <li><a href="#faq">FAQs</a></li>
            </ul>
          </div>

          {/* Services */}
          <div className="footer-col">
            <h4 className="footer-title">Our Services</h4>
            <ul className="footer-links">
              <li><a href="#services">Root Canal Treatment</a></li>
              <li><a href="#services">Dental Implants</a></li>
              <li><a href="#services">Braces & Orthodontics</a></li>
              <li><a href="#services">Teeth Whitening</a></li>
              <li><a href="#services">Smile Makeover</a></li>
              <li><a href="#services">Wisdom Tooth Extraction</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h4 className="footer-title">Contact Us</h4>
            <ul className="footer-contact">
              <li>
                <MapPin size={20} className="text-primary" />
                <span>No.133, 1st Floor, Upstairs of Sri Vaari Medicals, Saravanampatti, Coimbatore</span>
              </li>
              <li>
                <Phone size={20} className="text-primary" />
                <span>+91 90031 70180</span>
              </li>
              <li>
                <Mail size={20} className="text-primary" />
                <span>info@elitedental.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 Elite Dental Clinic. All Rights Reserved.</p>
          <motion.button 
            className="back-to-top"
            onClick={scrollToTop}
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.9 }}
          >
            <ArrowUp size={24} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
