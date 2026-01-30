import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './GlassCard.css';

const GlassCard = ({ 
  children, 
  className = "", 
  delay = 0,
  hover = true 
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const variants = {
    hidden: { 
      opacity: 0, 
      y: 60, 
      scale: 0.95 
    },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1 
    }
  };

  const hoverVariants = hover ? {
    scale: 1.02,
    y: -8,
    transition: { duration: 0.3, ease: "easeOut" }
  } : {};

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={variants}
      transition={{
        duration: 0.8,
        delay: delay,
        ease: [0.21, 0.47, 0.32, 0.98]
      }}
      className={`glass-card ${className}`}
      whileHover={hoverVariants}
    >
      {children}
    </motion.div>
  );
};

export default GlassCard;