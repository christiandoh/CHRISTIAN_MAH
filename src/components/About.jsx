import React from 'react';
import { motion } from 'framer-motion';
import GlassCard from './GlassCard';
import { personalInfo, conferences } from '../data/content';
import './About.css';

const About = () => {
  return (
    <section className="section about-section" id="about">
      <div className="container">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">About Me</h2>
          <GlassCard delay={0.2}>
            <p className="about-text">
              {personalInfo.bio}
            </p>
            <p className="about-text highlight">
              I am committed to optimizing operations while ensuring legal compliance 
              and data security, contributing to the success of large-scale projects 
              and operational excellence.
            </p>
          </GlassCard>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="forums-section"
          >
            <h3 className="subsection-title">International Forums & Conferences</h3>
            <GlassCard delay={0.4}>
              <div className="forums-grid">
                {conferences.map((conference, index) => (
                  <motion.div
                    key={conference.id}
                    className="forum-item"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="forum-icon">
                      <i className={conference.icon}></i>
                    </div>
                    <div className="forum-content">
                      <h4 className="forum-title">{conference.title}</h4>
                      <div className="forum-meta">
                        <span className="forum-role">{conference.role}</span>
                        <span className="forum-year">{conference.year}</span>
                      </div>
                      <p className="forum-topic">{conference.topic}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;