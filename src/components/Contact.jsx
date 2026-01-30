import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Linkedin } from 'lucide-react';
import GlassCard from './GlassCard';
import { personalInfo } from '../data/content';
import './Contact.css';

const Contact = () => {
  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Contact</h2>
          <GlassCard delay={0.2} className="contact-card">
            <p className="contact-intro">
              N'hésitez pas à me contacter pour toute opportunité de collaboration, 
              conseil en conformité réglementaire, ou discussion sur les projets fintech 
              et la protection des données.
            </p>
            
            <div className="contact-methods">
              <motion.a 
                href={`mailto:${personalInfo.email}`}
                className="contact-button"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <Mail size={20} />
                <span>Email</span>
              </motion.a>
              
              <motion.a 
                href={`tel:${personalInfo.phone}`}
                className="contact-button"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <Phone size={20} />
                <span>Téléphone</span>
              </motion.a>
              
              <motion.a 
                href="#"
                className="contact-button"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <Linkedin size={20} />
                <span>LinkedIn</span>
              </motion.a>
            </div>

            <div className="contact-info-grid">
              <div className="contact-info-item">
                <Mail size={20} />
                <div>
                  <div className="info-label">Email</div>
                  <a href={`mailto:${personalInfo.email}`} className="info-value">
                    {personalInfo.email}
                  </a>
                </div>
              </div>
              
              <div className="contact-info-item">
                <Phone size={20} />
                <div>
                  <div className="info-label">Téléphone</div>
                  <a href={`tel:${personalInfo.phone}`} className="info-value">
                    {personalInfo.phone}
                  </a>
                </div>
              </div>
              
              <div className="contact-info-item">
                <MapPin size={20} />
                <div>
                  <div className="info-label">Localisation</div>
                  <div className="info-value">{personalInfo.location}</div>
                </div>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;