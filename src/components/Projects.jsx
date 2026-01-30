import React from 'react';
import { motion } from 'framer-motion';
import GlassCard from './GlassCard';
import { achievements, humanitarianProjects, conferences } from '../data/content';
import './Projects.css';

const ProjectCard = ({ project, delay = 0 }) => {
  return (
    <GlassCard delay={delay} className="project-card">
      <div className="project-icon"><i className={project.icon}></i></div>
      <div className="project-category">{project.category}</div>
      <h3 className="project-title">{project.title}</h3>
      <p className="project-description">{project.description}</p>
      {project.location && (
        <div className="project-location"><i className="fa-solid fa-location-dot"></i> {project.location}</div>
      )}
      {project.impact && (
        <div className="project-impact">
          <span className="impact-label">Impact:</span> {project.impact}
        </div>
      )}
      <motion.div 
        className="project-glow"
        animate={{
          opacity: [0.3, 0.6, 0.3],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </GlassCard>
  );
};

const ConferenceCard = ({ conference, delay = 0 }) => {
  return (
    <GlassCard delay={delay} className="conference-card">
      <div className="conference-icon"><i className={conference.icon}></i></div>
      <h3 className="conference-title">{conference.title}</h3>
      <div className="conference-role">{conference.role}</div>
      <div className="conference-year">{conference.year}</div>
      <p className="conference-topic">{conference.topic}</p>
    </GlassCard>
  );
};

const Projects = () => {
  return (
    <section className="section projects-section" id="projects">
      <div className="container">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Réalisations & Projets</h2>
          
          {/* Achievements */}
          <div className="project-category-section">
            <h3 className="category-heading">Réalisations Professionnelles</h3>
            <div className="projects-grid">
              {achievements.map((achievement, index) => (
                <ProjectCard 
                  key={achievement.id} 
                  project={achievement} 
                  delay={index * 0.1}
                />
              ))}
            </div>
          </div>

          {/* Humanitarian Projects */}
          <div className="project-category-section">
            <h3 className="category-heading">Projets Humanitaires</h3>
            <div className="projects-grid">
              {humanitarianProjects.map((project, index) => (
                <ProjectCard 
                  key={project.id} 
                  project={project} 
                  delay={index * 0.1}
                />
              ))}
            </div>
          </div>

          {/* Conferences */}
          <div className="project-category-section">
            <h3 className="category-heading">Forums & Conférences</h3>
            <div className="conferences-grid">
              {conferences.map((conference, index) => (
                <ConferenceCard 
                  key={conference.id} 
                  conference={conference} 
                  delay={index * 0.1}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;