import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaReact, FaNodeJs, FaPython, FaJs, FaHtml5,
  FaGitAlt, FaDocker, FaLinux, FaShieldAlt, FaDatabase,
  FaCode, FaTerminal, FaRocket, FaBrain, FaLock, FaServer, FaWifi
} from 'react-icons/fa';
import './Skills.css';

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('security');

  const categories = [
    { id: 'security', label: 'Security & DFIR', icon: FaShieldAlt },
    { id: 'languages', label: 'Languages', icon: FaCode },
    { id: 'tools', label: 'Tools & OS', icon: FaTerminal },
    { id: 'web', label: 'Web & Databases', icon: FaServer },
  ];

  const skills = {
    security: [
      { name: 'Wireshark', level: 90, icon: FaWifi, color: '#1679A7' },
      { name: 'Nmap', level: 88, icon: FaShieldAlt, color: '#00FF41' },
      { name: 'Burp Suite', level: 85, icon: FaLock, color: '#FF6633' },
      { name: 'Metasploit', level: 80, icon: FaRocket, color: '#E34234' },
      { name: 'Cellebrite / UFED', level: 82, icon: FaShieldAlt, color: '#0077CC' },
      { name: 'FTK Imager', level: 80, icon: FaBrain, color: '#7B2FBE' },
      { name: 'Nessus', level: 75, icon: FaShieldAlt, color: '#00BFA5' },
      { name: 'Autopsy', level: 78, icon: FaLock, color: '#FF8C00' },
      { name: 'SIEM / Log Analysis', level: 83, icon: FaTerminal, color: '#00D4FF' },
      { name: 'Penetration Testing', level: 84, icon: FaShieldAlt, color: '#FF4444' },
      { name: 'OWASP Top 10', level: 87, icon: FaLock, color: '#FFA500' },
      { name: 'OSINT', level: 88, icon: FaBrain, color: '#4CAF50' },
    ],
    languages: [
      { name: 'Python', level: 88, icon: FaPython, color: '#3776AB' },
      { name: 'Java', level: 78, icon: FaCode, color: '#E76F00' },
      { name: 'Bash / Shell', level: 85, icon: FaTerminal, color: '#00FF41' },
      { name: 'SQL', level: 80, icon: FaDatabase, color: '#00758F' },
      { name: 'JavaScript', level: 82, icon: FaJs, color: '#F7DF1E' },
      { name: 'HTML / CSS', level: 85, icon: FaHtml5, color: '#E34F26' },
      { name: 'C', level: 75, icon: FaCode, color: '#A8B9CC' },
    ],
    tools: [
      { name: 'Linux (Ubuntu/Kali)', level: 90, icon: FaLinux, color: '#FCC624' },
      { name: 'Git / GitHub', level: 88, icon: FaGitAlt, color: '#F05032' },
      { name: 'Docker', level: 80, icon: FaDocker, color: '#2496ED' },
      { name: 'VirtualBox', level: 85, icon: FaServer, color: '#183A61' },
      { name: 'TryHackMe', level: 88, icon: FaShieldAlt, color: '#C11111' },
      { name: 'Windows Forensics', level: 82, icon: FaCode, color: '#0078D6' },
      { name: 'TCP/IP / DNS / VPN', level: 84, icon: FaWifi, color: '#00D4AA' },
      { name: 'CCNA-level Networking', level: 78, icon: FaWifi, color: '#049FD9' },
    ],
    web: [
      { name: 'React.js', level: 82, icon: FaReact, color: '#61DAFB' },
      { name: 'Node.js', level: 78, icon: FaNodeJs, color: '#339933' },
      { name: 'MongoDB', level: 75, icon: FaDatabase, color: '#47A248' },
      { name: 'REST API', level: 80, icon: FaCode, color: '#FF6B6B' },
      { name: 'LangChain / OpenAI', level: 72, icon: FaBrain, color: '#412991' },
      { name: 'NLP / ML', level: 70, icon: FaBrain, color: '#FF6F00' },
    ],
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { delayChildren: 0.3, staggerChildren: 0.1 }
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

  return (
    <section id="skills" className="skills">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Technical Skills
        </motion.h2>

        <motion.div
          className="skill-categories"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(category.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <category.icon />
              {category.label}
            </motion.button>
          ))}
        </motion.div>

        <motion.div
          className="skills-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          key={activeCategory}
        >
          {skills[activeCategory].map((skill, index) => (
            <motion.div
              key={skill.name}
              className="skill-card"
              variants={itemVariants}
              whileHover={{ scale: 1.05, rotateY: 5 }}
              transition={{ duration: 0.3 }}
            >
              <div className="skill-header">
                <div className="skill-icon" style={{ color: skill.color }}>
                  <skill.icon />
                </div>
                <div className="skill-info">
                  <h3 className="skill-name">{skill.name}</h3>
                  <span className="skill-level">{skill.level}%</span>
                </div>
              </div>

              <div className="skill-progress-container">
                <div className="skill-progress-bar">
                  <motion.div
                    className="skill-progress-fill"
                    style={{
                      background: `linear-gradient(90deg, ${skill.color}, ${skill.color}80)`,
                      boxShadow: `0 0 20px ${skill.color}40`
                    }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 1.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="skills-summary"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <h3>Skills Overview</h3>
          <div className="summary-grid">
            <div className="summary-item">
              <div className="summary-icon"><FaShieldAlt /></div>
              <div className="summary-content">
                <h4>Cybersecurity & DFIR</h4>
                <p>ISC2 CC certified. Proficient in vulnerability assessment, digital forensics, OSINT, and ethical hacking</p>
              </div>
            </div>
            <div className="summary-item">
              <div className="summary-icon"><FaBrain /></div>
              <div className="summary-content">
                <h4>Digital Forensics</h4>
                <p>Real-world forensic investigations with Cellebrite UFED, FTK Imager, Autopsy on multi-device evidence</p>
              </div>
            </div>
            <div className="summary-item">
              <div className="summary-icon"><FaCode /></div>
              <div className="summary-content">
                <h4>Development</h4>
                <p>Full-stack capable with React, Node.js, Python, MongoDB, Docker. Built tools used by 200+ analysts</p>
              </div>
            </div>
            <div className="summary-item">
              <div className="summary-icon"><FaLinux /></div>
              <div className="summary-content">
                <h4>Networking & OS</h4>
                <p>Linux (Ubuntu/Kali/RHEL), TCP/IP, DNS, VPN, CCNA-level networking, and CLI expertise</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
