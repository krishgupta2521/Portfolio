import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaShieldAlt, FaRocket, FaBrain, FaTerminal, FaLock, FaUserSecret } from 'react-icons/fa';
import './About.css';

const About = () => {
  const [activeTab, setActiveTab] = useState('about');

  const tabs = [
    { id: 'about', label: 'About Me', icon: FaUserSecret },
    { id: 'education', label: 'Education', icon: FaBrain },
    { id: 'values', label: 'Values', icon: FaShieldAlt }
  ];

  const skills = [
    { name: 'Cybersecurity & DFIR', level: 88, icon: FaShieldAlt },
    { name: 'Digital Forensics', level: 85, icon: FaLock },
    { name: 'Python / Bash / Java', level: 83, icon: FaTerminal },
    { name: 'Network Security', level: 86, icon: FaBrain },
    { name: 'Full Stack (React/Node)', level: 78, icon: FaRocket },
    { name: 'OSINT & Threat Intel', level: 82, icon: FaUserSecret }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { delayChildren: 0.3, staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'about':
        return (
          <motion.div
            className="tab-content"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="about-text">
              <p>
                I'm <strong>Krish Gupta</strong>, a B.Tech Computer Science & Engineering student at 
                Dronacharya College of Engineering, Gurugram. My passion lies at the intersection of 
                cybersecurity, digital forensics, and software development.
              </p>
              <p>
                Currently serving as <strong>Technical Head at CyberCIA Forge</strong> — a cybersecurity 
                community of 200+ students where I lead workshops, CTF challenges, and structured learning 
                roadmaps covering DFIR, OSINT, and Ethical Hacking.
              </p>
              <p>
                I've worked as a <strong>Cybersecurity Intern at Haryana Police</strong> and as a 
                <strong> Digital Forensics Analyst at Enreach Solution</strong>, assisting real 
                high-profile forensic investigations in collaboration with CBI, DGGI, and CCI.
              </p>
            </div>
            <div className="about-highlights">
              <div className="highlight-item">
                <span className="highlight-icon">🛡️</span>
                <div>
                  <h4>ISC2 CC Certified</h4>
                  <p>Certified in Cybersecurity principles & incident response</p>
                </div>
              </div>
              <div className="highlight-item">
                <span className="highlight-icon">🔍</span>
                <div>
                  <h4>Digital Forensics</h4>
                  <p>Worked on real investigations with law enforcement agencies</p>
                </div>
              </div>
              <div className="highlight-item">
                <span className="highlight-icon">👥</span>
                <div>
                  <h4>Community Leader</h4>
                  <p>Leading 200+ students in cybersecurity education</p>
                </div>
              </div>
            </div>
          </motion.div>
        );
      case 'education':
        return (
          <motion.div
            className="tab-content"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mission-content">
              <h3>Education</h3>
              <div className="mission-goals">
                <div className="goal-item">
                  <FaBrain className="goal-icon" />
                  <div>
                    <h4>B.Tech — Computer Science & Engineering</h4>
                    <p>Dronacharya College of Engineering, Gurugram, Haryana</p>
                    <span className="edu-date">Aug 2023 – Present</span>
                  </div>
                </div>
                <div className="goal-item">
                  <FaBrain className="goal-icon" />
                  <div>
                    <h4>Senior Secondary (CBSE) — 89%</h4>
                    <p>Gitarattan Global School, Rohini, Delhi</p>
                    <span className="edu-date">April 2021 – March 2023</span>
                  </div>
                </div>
                <div className="goal-item">
                  <FaBrain className="goal-icon" />
                  <div>
                    <h4>High School (CBSE) — 94%</h4>
                    <p>Gitarattan Global School, Rohini, Delhi</p>
                    <span className="edu-date">April 2020 – March 2021</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        );
      case 'values':
        return (
          <motion.div
            className="tab-content"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="values-content">
              <h3>Core Values</h3>
              <div className="values-grid">
                <div className="value-item">
                  <h4>Integrity</h4>
                  <p>Ethical hacking with responsible disclosure and legal boundaries</p>
                </div>
                <div className="value-item">
                  <h4>Continuous Learning</h4>
                  <p>Always expanding knowledge in evolving threat landscapes</p>
                </div>
                <div className="value-item">
                  <h4>Community</h4>
                  <p>Sharing knowledge and building the next generation of security professionals</p>
                </div>
                <div className="value-item">
                  <h4>Precision</h4>
                  <p>Meticulous attention to detail in forensic investigations and code</p>
                </div>
              </div>
            </div>
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <section id="about" className="about">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          About Me
        </motion.h2>

        <div className="about-content">
          <motion.div
            className="about-tabs"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="tab-buttons">
              {tabs.map((tab) => (
                <motion.button
                  key={tab.id}
                  className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <tab.icon />
                  {tab.label}
                </motion.button>
              ))}
            </div>
            {renderTabContent()}
          </motion.div>

          <motion.div
            className="skills-section"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3>Core Competencies</h3>
            <div className="skills-grid">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  className="skill-item"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="skill-header">
                    <skill.icon className="skill-icon" />
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-percentage">{skill.level}%</span>
                  </div>
                  <div className="skill-bar">
                    <motion.div
                      className="skill-progress"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: index * 0.1 + 0.5 }}
                      viewport={{ once: true }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
