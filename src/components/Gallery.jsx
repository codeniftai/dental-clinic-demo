import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ZoomIn, X } from 'lucide-react';
import './Gallery.css';

const galleryImages = [
  { id: 1, src: '/clinic_interior.png', alt: 'Clinic Interior', category: 'Clinic' },
  { id: 2, src: '/doctor_profile.png', alt: 'Doctor Consultation', category: 'Team' },
  { id: 3, src: '/clinic_interior.png', alt: 'Advanced Equipment', category: 'Equipment' },
  { id: 4, src: '/clinic_interior.png', alt: 'Waiting Area', category: 'Clinic' },
  { id: 5, src: '/tooth_3d.png', alt: 'Dental Tech', category: 'Technology' },
  { id: 6, src: '/clinic_interior.png', alt: 'Treatment Room', category: 'Clinic' },
];

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section id="gallery" className="section gallery-section">
      <div className="container">
        <div className="text-center mb-12">
          <motion.h4 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-bold uppercase tracking-wider mb-2"
          >
            Our Gallery
          </motion.h4>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="heading-2"
          >
            A Glimpse of <span className="text-gradient">Excellence</span>
          </motion.h2>
        </div>

        <div className="gallery-masonry">
          {galleryImages.map((img, idx) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="gallery-item"
              onClick={() => setSelectedImage(img)}
            >
              <img src={img.src} alt={img.alt} loading="lazy" />
              <div className="gallery-overlay">
                <ZoomIn size={32} className="text-white mb-2" />
                <span className="text-white font-medium">{img.alt}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lightbox"
            onClick={() => setSelectedImage(null)}
          >
            <button className="lightbox-close" onClick={() => setSelectedImage(null)}>
              <X size={32} />
            </button>
            <motion.img
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="lightbox-img"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
