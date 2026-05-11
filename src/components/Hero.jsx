import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { ChevronDown, Star, Users, Award, Shield } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  const controls = useAnimation();

  useEffect(() => {
    controls.start(i => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.15 + 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }));
  }, [controls]);

  return (
    <section id="home" className="hero-section">
      <div className="mesh-bg"></div>
      
      {/* Animated subtle particles */}
      <div className="particles-container">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="particle"
            animate={{
              y: [0, -20, 0],
              x: [0, 10, 0],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 10 + 5}px`,
              height: `${Math.random() * 10 + 5}px`,
            }}
          />
        ))}
      </div>

      <div className="container hero-container">
        <div className="hero-content">
          <motion.div 
            custom={0} initial={{ opacity: 0, y: 30 }} animate={controls}
            className="badge"
          >
            <Star size={16} className="text-yellow-500" />
            <span>Top Rated Dental Clinic in Coimbatore</span>
          </motion.div>
          
          <motion.h1 
            custom={1} initial={{ opacity: 0, y: 30 }} animate={controls}
            className="heading-1 hero-title"
          >
            Professional & Affordable <br />
            <span className="text-gradient">Dental Care</span> in Coimbatore
          </motion.h1>
          
          <motion.p 
            custom={2} initial={{ opacity: 0, y: 30 }} animate={controls}
            className="subtitle hero-subtitle"
          >
            Providing painless, affordable, specialized dental treatments with 17+ years of expertise under Dr. Saritha R. Devanand.
          </motion.p>
          
          <motion.div 
            custom={3} initial={{ opacity: 0, y: 30 }} animate={controls}
            className="hero-cta"
          >
            <a href="#appointment" className="btn btn-primary btn-lg">
              Book Appointment
            </a>
            <a href="#services" className="btn btn-outline btn-lg">
              View Services
            </a>
          </motion.div>

          <motion.div 
            custom={4} initial={{ opacity: 0, y: 30 }} animate={controls}
            className="hero-stats"
          >
            <div className="stat-item glass">
              <Award className="stat-icon" />
              <div>
                <h4 className="stat-value">17+ Years</h4>
                <p className="stat-label">Experience</p>
              </div>
            </div>
            <div className="stat-item glass">
              <Star className="stat-icon text-yellow" />
              <div>
                <h4 className="stat-value">4.9/5</h4>
                <p className="stat-label">Patient Rating</p>
              </div>
            </div>
            <div className="stat-item glass">
              <Users className="stat-icon" />
              <div>
                <h4 className="stat-value">5000+</h4>
                <p className="stat-label">Happy Patients</p>
              </div>
            </div>
            <div className="stat-item glass">
              <Shield className="stat-icon" />
              <div>
                <h4 className="stat-value">Budget</h4>
                <p className="stat-label">Friendly Care</p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="hero-visual">
          <motion.div 
            className="tooth-model-container"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            {/* Glow effect behind tooth */}
            <div className="glow-sphere"></div>
            
            <motion.img 
              src="/tooth_3d.png" 
              alt="3D Tooth Model" 
              className="tooth-3d-img"
              animate={{ 
                y: [0, -15, 0],
                rotateZ: [-2, 2, -2]
              }}
              transition={{ 
                duration: 6, 
                repeat: Infinity,
                ease: "easeInOut" 
              }}
            />
            
            {/* Floating UI Elements around tooth */}
            <motion.div 
              className="floating-card glass fc-1"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            >
              <div className="fc-icon bg-green">✓</div>
              <span>Painless Treatment</span>
            </motion.div>
            
            <motion.div 
              className="floating-card glass fc-2"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            >
              <div className="fc-icon bg-blue">🦷</div>
              <span>Advanced Implants</span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.div 
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <span className="scroll-text">Scroll Down</span>
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
