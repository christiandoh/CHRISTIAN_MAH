import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="footer-content"
      >
        <p>
          © {new Date().getFullYear()} MAH GOGBEU CHRISTIAN. 
          Conçu avec <Heart size={16} className="heart-icon" /> pour l'innovation.
        </p>
        <p className="footer-tagline">
          Data Protection · Compliance · Fintech Innovation
        </p>
      </motion.div>
    </footer>
  );
};

export default Footer;