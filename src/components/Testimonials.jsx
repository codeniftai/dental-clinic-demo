import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import './Testimonials.css';

const testimonials = [
  {
    id: 1,
    name: "Rajesh Kumar",
    treatment: "Root Canal Treatment",
    text: "Budget friendly and excellent care. Dr. Saritha explained everything clearly and the procedure was completely painless. Highly recommended!",
    rating: 5,
    avatar: "RK"
  },
  {
    id: 2,
    name: "Priya M.",
    treatment: "Dental Implants",
    text: "The doctor is very gentle and professional. The clinic is extremely clean and equipped with modern tools. I am very happy with my implants.",
    rating: 5,
    avatar: "PM"
  },
  {
    id: 3,
    name: "Karthik S.",
    treatment: "Teeth Whitening",
    text: "Fantastic experience. The staff is welcoming and the treatment results were better than I expected. Best dental clinic in Saravanampatti.",
    rating: 5,
    avatar: "KS"
  }
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  // Auto slide
  useEffect(() => {
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="testimonials" className="section testimonials-section">
      <div className="container">
        <div className="text-center mb-12">
          <motion.h4 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-bold uppercase tracking-wider mb-2"
          >
            Patient Stories
          </motion.h4>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="heading-2"
          >
            What Our Patients <span className="text-gradient">Say</span>
          </motion.h2>
        </div>

        <div className="testimonial-carousel">
          <button className="carousel-btn prev" onClick={prev}><ChevronLeft /></button>
          
          <div className="carousel-viewport">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="testimonial-card glass-card"
              >
                <Quote size={48} className="quote-icon" />
                <div className="stars">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} size={20} className="star filled" />
                  ))}
                </div>
                <p className="testimonial-text">"{testimonials[currentIndex].text}"</p>
                <div className="patient-info">
                  <div className="patient-avatar">{testimonials[currentIndex].avatar}</div>
                  <div>
                    <h5 className="patient-name">{testimonials[currentIndex].name}</h5>
                    <p className="patient-treatment">{testimonials[currentIndex].treatment}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <button className="carousel-btn next" onClick={next}><ChevronRight /></button>
        </div>
        
        <div className="carousel-dots">
          {testimonials.map((_, idx) => (
            <button 
              key={idx} 
              className={`dot ${idx === currentIndex ? 'active' : ''}`}
              onClick={() => setCurrentIndex(idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
