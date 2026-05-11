import React from 'react';
import { motion } from 'framer-motion';
import { IndianRupee, UserCheck, Stethoscope, AlertCircle, Users, Activity } from 'lucide-react';
import './WhyChooseUs.css';

const features = [
  { icon: <IndianRupee size={32} />, title: 'Affordable Pricing', desc: 'Transparent and budget-friendly treatments.' },
  { icon: <UserCheck size={32} />, title: 'Experienced Dentist', desc: '17+ years of specialized clinical experience.' },
  { icon: <Stethoscope size={32} />, title: 'Advanced Equipment', desc: 'State-of-the-art dental technology.' },
  { icon: <AlertCircle size={32} />, title: 'Emergency Care', desc: 'Prompt attention for dental emergencies.' },
  { icon: <Users size={32} />, title: 'Family Friendly', desc: 'Comfortable environment for all ages.' },
  { icon: <Activity size={32} />, title: 'Pain-Free Treatment', desc: 'Gentle approach to ensure your comfort.' },
];

const WhyChooseUs = () => {
  return (
    <section className="section why-choose-us mesh-bg-dark">
      <div className="container">
        <div className="wcu-header text-center">
          <motion.h4 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-bold uppercase tracking-wider mb-2"
          >
            Why Choose Us
          </motion.h4>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="heading-2 mb-4 text-white"
          >
            Premium Care You Can <span className="text-gradient">Trust</span>
          </motion.h2>
        </div>

        <div className="wcu-grid">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="wcu-card hover-lift"
            >
              <div className="wcu-icon-wrapper">
                {feature.icon}
              </div>
              <h4 className="wcu-title">{feature.title}</h4>
              <p className="wcu-desc">{feature.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Infographic Stats */}
        <motion.div 
          className="wcu-infographic"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="info-stat">
            <div className="info-circle">
              <span className="info-num">98<span className="text-primary">%</span></span>
            </div>
            <p>Patient Satisfaction</p>
          </div>
          <div className="info-stat">
            <div className="info-circle">
              <span className="info-num">4.9<span className="text-primary">★</span></span>
            </div>
            <p>Google Rating</p>
          </div>
          <div className="info-stat">
            <div className="info-circle">
              <span className="info-num">17<span className="text-primary">+</span></span>
            </div>
            <p>Years of Trust</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
