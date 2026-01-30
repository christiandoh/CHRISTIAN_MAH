import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';
import GlassCard from './GlassCard';
import { education } from '../data/content';
import './Education.css';

const EducationCard = ({ edu, index }) => {
  return (
    <GlassCard delay={index * 0.1} className="education-card">
      <div className="education-icon">
        <GraduationCap size={28} />
      </div>
      <div className="education-content">
        <h3 className="education-degree">{edu.degree}</h3>
        <div className="education-institution">{edu.institution}</div>
        <div className="education-meta">
          <span className="education-period">
            <Calendar size={14} />
            {edu.period}
          </span>
          <span className="education-location">
            <MapPin size={14} />
            {edu.location}
          </span>
        </div>
      </div>
    </GlassCard>
  );
};

const Education = () => {
  return (
    <section className="section education-section" id="education">
      <div className="container">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Formation</h2>
          <div className="education-grid">
            {education.map((edu, index) => (
              <EducationCard key={edu.id} edu={edu} index={index} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;