import React from 'react';
import { motion } from 'framer-motion';
import { Stethoscope, ShieldCheck, Award, HeartHandshake } from 'lucide-react';
import './About.css';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="about" className="section about-section">
      {/* Morph blobs */}
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>

      <div className="container about-container">
        <motion.div 
          className="about-image-wrapper"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <div className="image-frame layer-1"></div>
          <div className="image-frame layer-2"></div>
          <img src="/clinic_interior.png" alt="Elite Dental Clinic Interior" className="about-image" />
          
          {/* Floating badge */}
          <motion.div 
            className="about-floating-badge glass"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="text-primary font-bold text-2xl">17+</div>
            <div className="text-sm font-medium">Years of Trust</div>
          </motion.div>
        </motion.div>

        <motion.div 
          className="about-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.h4 variants={itemVariants} className="text-primary font-bold uppercase tracking-wider mb-2">
            About Elite Dental Clinic
          </motion.h4>
          <motion.h2 variants={itemVariants} className="heading-2 mb-6">
            Your Trusted Partner for a <span className="text-gradient">Healthy Smile</span>
          </motion.h2>
          <motion.p variants={itemVariants} className="subtitle mb-8">
            Elite Dental Clinic in Saravanampatti is one of Coimbatore's most trusted dental practices. 
            We are committed to offering affordable, advanced, and painless dental care in a comfortable environment.
          </motion.p>

          <motion.div variants={containerVariants} className="highlights-grid">
            {[
              { icon: <Stethoscope />, title: "Advanced Technology" },
              { icon: <ShieldCheck />, title: "Sterilized Environment" },
              { icon: <Award />, title: "Experienced Specialists" },
              { icon: <HeartHandshake />, title: "Affordable Treatments" }
            ].map((item, idx) => (
              <motion.div key={idx} variants={itemVariants} className="highlight-card hover-lift glass">
                <div className="highlight-icon">{item.icon}</div>
                <h5 className="font-semibold">{item.title}</h5>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
