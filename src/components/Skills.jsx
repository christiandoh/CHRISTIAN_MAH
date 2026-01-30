import React, { useState } from 'react';
import { motion } from 'framer-motion';
import GlassCard from './GlassCard';
import { skills, languages } from '../data/content';
import './Skills.css';

const SkillBadge = ({ skill, delay = 0 }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ scale: 1.05, y: -4 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="skill-badge"
    >
      <span className="skill-name">{skill.name}</span>
      <div className="skill-level-container">
        <motion.div 
          className="skill-level"
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: delay + 0.2, ease: "easeOut" }}
        />
      </div>
      <span className="skill-percentage">{skill.level}%</span>
      <motion.div
        className="skill-glow"
        animate={isHovered ? { opacity: 0.8, scale: 1.5 } : { opacity: 0, scale: 1 }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
};

const LanguageBadge = ({ language, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="language-badge"
    >
      <div className="language-info">
        <span className="language-name">{language.name}</span>
        <span className="language-level">{language.level}</span>
      </div>
      <div className="language-bar">
        <motion.div 
          className="language-fill"
          initial={{ width: 0 }}
          whileInView={{ width: `${language.percentage}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: delay + 0.2 }}
        />
      </div>
    </motion.div>
  );
};

const Skills = () => {
  return (
    <section className="section skills-section" id="skills">
      <div className="container">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Compétences & Expertise</h2>
          
          <GlassCard delay={0.2} hover={false}>
            <div className="skills-grid">
              {skills.map((category, catIndex) => (
                <div key={catIndex} className="skill-category">
                  <h3 className="skill-category-title">{category.category}</h3>
                  {category.items.map((skill, skillIndex) => (
                    <SkillBadge 
                      key={skillIndex} 
                      skill={skill} 
                      delay={catIndex * 0.1 + skillIndex * 0.05}
                    />
                  ))}
                </div>
              ))}
            </div>
          </GlassCard>

          <div className="languages-section">
            <h3 className="subsection-title">Langues</h3>
            <GlassCard delay={0.4} hover={false}>
              <div className="languages-grid">
                {languages.map((language, index) => (
                  <LanguageBadge 
                    key={index} 
                    language={language} 
                    delay={0.1 * index}
                  />
                ))}
              </div>
            </GlassCard>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;