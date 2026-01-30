import React from 'react';
import { motion } from 'framer-motion';
import './Background.css';

const Background = () => {
  return (
    <>
      {/* Static Backgrounds */}
      <div className="background-gradient" />
      <div className="background-mesh" />
      <div className="grain-overlay" />
      
      {/* Animated Floating Orbs */}
      <motion.div 
        className="orb orb-1"
        animate={{
          x: [0, 100, 0],
          y: [0, -80, 0],
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3]
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div 
        className="orb orb-2"
        animate={{
          x: [0, -120, 0],
          y: [0, 100, 0],
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.5, 0.2]
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div 
        className="orb orb-3"
        animate={{
          x: [0, 80, 0],
          y: [0, -60, 0],
          scale: [1, 1.15, 1],
          opacity: [0.25, 0.55, 0.25]
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </>
  );
};

export default Background;