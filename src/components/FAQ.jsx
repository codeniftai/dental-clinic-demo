import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import './FAQ.css';

const faqs = [
  {
    question: "Is root canal treatment painful?",
    answer: "Not at all. With our advanced rotary endodontics and effective local anesthesia, root canal treatments at Elite Dental are virtually painless and extremely comfortable."
  },
  {
    question: "What is the cost of dental implants?",
    answer: "The cost of dental implants varies depending on the type of implant and your specific needs. However, we are known for providing premium implants at very affordable and budget-friendly prices. We recommend a consultation for an exact quote."
  },
  {
    question: "Do you provide braces for adults?",
    answer: "Yes, we offer various orthodontic solutions for adults, including traditional metal braces, ceramic braces, and invisible clear aligners."
  },
  {
    question: "Is an appointment required before visiting?",
    answer: "While walk-ins are welcome, we highly recommend booking an appointment to ensure you don't have to wait and our doctor can dedicate ample time to your consultation."
  },
  {
    question: "Is emergency dental care available?",
    answer: "Yes, we understand dental emergencies can happen anytime. We provide prompt attention and relief for severe toothaches, trauma, and other dental emergencies."
  }
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="faq" className="section faq-section">
      <div className="container">
        <div className="faq-container">
          <div className="faq-header">
            <motion.h4 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-primary font-bold uppercase tracking-wider mb-2"
            >
              Have Questions?
            </motion.h4>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="heading-2 mb-4"
            >
              Frequently Asked <span className="text-gradient">Questions</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="subtitle"
            >
              Find answers to some of the most common questions our patients ask us.
            </motion.p>
          </div>

          <div className="faq-accordion">
            {faqs.map((faq, index) => (
              <motion.div 
                key={index} 
                className={`faq-item glass-card ${activeIndex === index ? 'active' : ''}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <button 
                  className="faq-question"
                  onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                >
                  <span className="font-semibold text-lg">{faq.question}</span>
                  <motion.div
                    animate={{ rotate: activeIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="faq-icon"
                  >
                    <ChevronDown />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {activeIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="faq-answer-wrapper"
                    >
                      <div className="faq-answer">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
