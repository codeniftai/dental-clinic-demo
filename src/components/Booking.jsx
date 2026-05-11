import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, User, Phone, Mail, MessageSquare, CheckCircle2 } from 'lucide-react';
import './Booking.css';

const Booking = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <section id="appointment" className="section booking-section">
      <div className="mesh-bg mesh-bg-rotated"></div>
      <div className="container">
        <div className="booking-wrapper glass-card">
          <div className="booking-content">
            <motion.h4 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-primary font-bold uppercase tracking-wider mb-2"
            >
              Book Appointment
            </motion.h4>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="heading-2 mb-4"
            >
              Get Your <span className="text-gradient">Perfect Smile</span> Today
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="subtitle mb-8"
            >
              Schedule a consultation with Dr. Saritha R. Devanand. Fill out the form, and our team will confirm your appointment shortly.
            </motion.p>

            <motion.div 
              className="booking-illustration"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <div className="cal-3d">
                <div className="cal-header">May 2026</div>
                <div className="cal-body">
                  <span className="cal-date active">11</span>
                  <span className="cal-date">12</span>
                  <span className="cal-date">13</span>
                </div>
              </div>
              <motion.div 
                className="floating-icon-1 glass"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <Clock className="text-primary" />
              </motion.div>
              <motion.div 
                className="floating-icon-2 glass"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: 1 }}
              >
                <Calendar className="text-secondary" />
              </motion.div>
            </motion.div>
          </div>

          <motion.div 
            className="booking-form-wrapper"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {isSubmitted ? (
              <motion.div 
                className="success-state"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <CheckCircle2 size={64} className="text-primary mb-4" />
                <h3 className="heading-2 mb-2">Request Sent!</h3>
                <p className="text-muted text-center">We will contact you shortly to confirm your appointment time.</p>
              </motion.div>
            ) : (
              <form className="booking-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="input-group">
                    <User className="input-icon" size={18} />
                    <input type="text" placeholder="Full Name" required />
                  </div>
                  <div className="input-group">
                    <Phone className="input-icon" size={18} />
                    <input type="tel" placeholder="Phone Number" required />
                  </div>
                </div>

                <div className="form-row">
                  <div className="input-group">
                    <Mail className="input-icon" size={18} />
                    <input type="email" placeholder="Email Address" />
                  </div>
                  <div className="input-group">
                    <select required defaultValue="">
                      <option value="" disabled>Treatment Type</option>
                      <option value="consultation">General Consultation</option>
                      <option value="root-canal">Root Canal</option>
                      <option value="implants">Implants</option>
                      <option value="braces">Braces</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="input-group">
                    <Calendar className="input-icon" size={18} />
                    <input type="date" required />
                  </div>
                  <div className="input-group">
                    <Clock className="input-icon" size={18} />
                    <input type="time" required />
                  </div>
                </div>

                <div className="input-group textarea-group">
                  <MessageSquare className="input-icon" size={18} />
                  <textarea placeholder="Message or Special Requirements" rows="3"></textarea>
                </div>

                <button type="submit" className="btn btn-primary w-full mt-4">
                  Book Appointment Now
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Booking;
