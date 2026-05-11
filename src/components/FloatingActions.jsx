import React from 'react';
import { PhoneCall, MessageCircle, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import './FloatingActions.css';

const FloatingActions = () => {
  return (
    <>
      <div className="floating-actions">
        <motion.a 
          href="https://wa.me/919003170180" 
          target="_blank" 
          rel="noopener noreferrer"
          className="float-btn whatsapp"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
        >
          <MessageCircle size={24} />
        </motion.a>
        
        <motion.a 
          href="tel:+919003170180" 
          className="float-btn call"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
        >
          <PhoneCall size={24} />
        </motion.a>
      </div>

      <div className="mobile-sticky-bar">
        <a href="#appointment" className="btn btn-primary w-full">
          <Calendar size={18} /> Book Appointment
        </a>
      </div>
    </>
  );
};

export default FloatingActions;
