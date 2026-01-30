import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle } from 'lucide-react';
import GlassCard from './GlassCard';
import { experiences } from '../data/content';
import './Experience.css';

const ExperienceCard = ({ experience, index }) => {
  return (
    <GlassCard delay={index * 0.1} className={experience.current ? 'highlight' : ''}>
      <div className="experience-header">
        <div className="experience-icon">
          <Briefcase size={24} />
        </div>
        <div className="experience-info">
          <h3 className="experience-role">{experience.role}</h3>
          <div className="experience-meta">
            <span className="experience-company">
              <Briefcase size={16} />
              {experience.company}
            </span>
            <span className="experience-location">
              <MapPin size={16} />
              {experience.location}
            </span>
          </div>
          <div className="experience-period">
            <Calendar size={16} />
            {experience.period}
            {experience.current && <span className="current-badge">En cours</span>}
          </div>
        </div>
      </div>
      
      <ul className="experience-tasks">
        {experience.tasks.map((task, idx) => (
          <motion.li 
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 + idx * 0.05 }}
          >
            <CheckCircle size={16} />
            <span>{task}</span>
          </motion.li>
        ))}
      </ul>
    </GlassCard>
  );
};

const Experience = () => {
  return (
    <section className="section experience-section" id="experience">
      <div className="container">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Expériences Professionnelles</h2>
          <div className="experience-timeline">
            {experiences.map((exp, index) => (
              <ExperienceCard 
                key={exp.id} 
                experience={exp} 
                index={index}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;