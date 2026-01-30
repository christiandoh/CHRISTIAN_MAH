import React from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
import { personalInfo } from '../data/content';
import './Hero.css';

const Hero = () => {
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 500], [0, 150]);
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);
  const heroScale = useTransform(scrollY, [0, 300], [1, 0.8]);
  
  const springConfig = { stiffness: 100, damping: 30, restDelta: 0.001 };
  const smoothY = useSpring(heroY, springConfig);

  const floatingAnimation = {
    y: [0, -10, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut"
    }
  };

  return (
    <motion.section 
      id="hero"
      className="hero-section"
      style={{ y: smoothY, opacity: heroOpacity, scale: heroScale }}
    >
      <div className="hero-content">
        <motion.div
          className="profile-container"
          animate={floatingAnimation}
        >
          <div className="profile-glow" />
          <motion.div 
            className="profile-image"
            initial={{ scale: 0, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{
              duration: 1,
              delay: 0.2,
              type: "spring",
              stiffness: 100
            }}
            whileHover={{ scale: 1.05 }}
          >
            <img 
              src="MAH.jpeg" 
              alt="MAH GOGBEU CHRISTIAN"
              className="profile-photo"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'block';
              }}
            />
            <div className="profile-placeholder" style={{ display: 'none' }}>
              <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="100" cy="75" r="35" fill="url(#profile-gradient)" opacity="0.9"/>
                <path d="M50 150C50 125 70 105 100 105C130 105 150 125 150 150L50 150Z" fill="url(#profile-gradient)" opacity="0.9"/>
                <defs>
                  <linearGradient id="profile-gradient" x1="50" y1="50" x2="150" y2="150">
                    <stop offset="0%" stopColor="#60A5FA" />
                    <stop offset="100%" stopColor="#A78BFA" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-text"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <motion.h1 
            className="hero-name"
            animate={{
              textShadow: [
                "0 0 20px rgba(96, 165, 250, 0.5)",
                "0 0 40px rgba(96, 165, 250, 0.8)",
                "0 0 20px rgba(96, 165, 250, 0.5)"
              ]
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            {personalInfo.name}
          </motion.h1>
          <motion.p 
            className="hero-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            {personalInfo.title}
          </motion.p>

          <motion.div 
            className="hero-contact"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            <div className="contact-item">
              <MapPin size={18} />
              <span>{personalInfo.location}</span>
            </div>
            <div className="contact-item">
              <Mail size={18} />
              <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
            </div>
            <div className="contact-item">
              <Phone size={18} />
              <a href={`tel:${personalInfo.phone}`}>{personalInfo.phone}</a>
            </div>
          </motion.div>
        </motion.div>

        <motion.div 
          className="scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ 
            opacity: { delay: 1.2, duration: 0.5 },
            y: { duration: 2, repeat: Infinity, ease: "easeInOut" }
          }}
        >
          <div className="scroll-line" />
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Hero;