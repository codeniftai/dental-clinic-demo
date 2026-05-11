import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, GraduationCap, Award, Stethoscope } from 'lucide-react';
import './Doctor.css';

const Doctor = () => {
  return (
    <section id="doctor" className="section doctor-section">
      <div className="container doctor-container">
        <div className="doctor-content">
          <motion.h4 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-bold uppercase tracking-wider mb-2"
          >
            Meet Your Doctor
          </motion.h4>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="heading-2 mb-4"
          >
            Dr. Saritha R. Devanand
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="subtitle mb-8"
          >
            Known for her compassionate, motherly care and painless treatment approach. With over 17 years of expertise, she has transformed thousands of smiles in Coimbatore.
          </motion.p>

          <div className="timeline-container">
            {[
              { icon: <GraduationCap />, title: "Education", desc: "BDS - Certified Dental Surgeon" },
              { icon: <Award />, title: "Experience", desc: "17+ Years in Clinical Practice" },
              { icon: <Stethoscope />, title: "Expertise", desc: "Root Canal & Implant Specialist" }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + (idx * 0.1) }}
                className="timeline-item"
              >
                <div className="timeline-icon">{item.icon}</div>
                <div className="timeline-content">
                  <h5 className="font-bold text-lg">{item.title}</h5>
                  <p className="text-muted">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="mt-8"
          >
            <a href="#appointment" className="btn btn-primary">Book Consultation</a>
          </motion.div>
        </div>

        <motion.div 
          className="doctor-visual"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <div className="doctor-image-container">
            <div className="glow-circle pulse"></div>
            <img src="/doctor_profile.png" alt="Dr. Saritha R. Devanand" className="doctor-image" />
            
            {/* Floating Badges */}
            <motion.div 
              className="doc-badge badge-1 glass"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <CheckCircle2 className="text-primary" size={20} />
              <span>Dental Specialist</span>
            </motion.div>

            <motion.div 
              className="doc-badge badge-2 glass"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, delay: 1 }}
            >
              <CheckCircle2 className="text-primary" size={20} />
              <span>Root Canal Expert</span>
            </motion.div>

            <motion.div 
              className="doc-badge badge-3 glass"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, delay: 0.5 }}
            >
              <CheckCircle2 className="text-primary" size={20} />
              <span>Implant Specialist</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Doctor;
