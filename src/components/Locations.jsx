import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Navigation } from 'lucide-react';
import './Locations.css';

const clinics = [
  {
    name: "Elite Dental Clinic",
    type: "Primary Branch",
    address: "No.133, 1st Floor, Upstairs of Sri Vaari Medicals, Opposite Priya Metal Mart, Thudiyalur Road, Saravanampatti, Coimbatore – 641035",
    phone: "+91 90031 70180",
    hours: "Mon–Sat: 10:00 AM – 8:30 PM\nSunday Closed",
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3915.659929891884!2d76.993721!3d11.082711!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8f714658a5e77%3A0x6b74e1d5a7d5c5f4!2sSaravanampatti%2C%20Coimbatore%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
  },
  {
    name: "Punnagai Elite Dental",
    type: "Secondary Branch",
    address: "No.33, Angana Thevar Layout, 80 Feet Road, Opposite Palani Andavar Temple, Ramanathapuram, Coimbatore – 641045",
    phone: "+91 94899 11789",
    hours: "Mon–Sat:\n10:00 AM – 1:00 PM\n5:00 PM – 8:30 PM",
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.899929891884!2d76.993721!3d10.992711!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba859af2f971cb5%3A0x29d4d1bc9170281b!2sRamanathapuram%2C%20Coimbatore%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
  }
];

const Locations = () => {
  return (
    <section id="contact" className="section locations-section">
      <div className="container">
        <div className="text-center mb-12">
          <motion.h4 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-bold uppercase tracking-wider mb-2"
          >
            Visit Us
          </motion.h4>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="heading-2"
          >
            Our Clinic <span className="text-gradient">Locations</span>
          </motion.h2>
        </div>

        <div className="locations-grid">
          {clinics.map((clinic, idx) => (
            <motion.div 
              key={idx}
              className="location-card glass-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
            >
              <div className="loc-badge">{clinic.type}</div>
              <h3 className="loc-title">{clinic.name}</h3>
              
              <div className="loc-details">
                <div className="loc-item">
                  <MapPin className="loc-icon" size={20} />
                  <p>{clinic.address}</p>
                </div>
                <div className="loc-item">
                  <Phone className="loc-icon" size={20} />
                  <a href={`tel:${clinic.phone.replace(/\s+/g, '')}`}>{clinic.phone}</a>
                </div>
                <div className="loc-item">
                  <Clock className="loc-icon" size={20} />
                  <p style={{ whiteSpace: 'pre-line' }}>{clinic.hours}</p>
                </div>
              </div>

              <div className="map-container">
                <iframe 
                  src={clinic.map} 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`Map of ${clinic.name}`}
                ></iframe>
              </div>
              
              <a 
                href="https://maps.google.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-outline w-full mt-4"
              >
                <Navigation size={18} /> Get Directions
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Locations;
