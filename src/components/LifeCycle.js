import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaTrophy, FaShieldAlt, FaRocket, FaAward, FaLaptop, FaCode } from 'react-icons/fa';
import './LifeCycle.css';

const LifeCycle = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All', icon: FaCode },
    { id: 'education', label: 'Education', icon: FaGraduationCap },
    { id: 'career', label: 'Experience', icon: FaLaptop },
    { id: 'achievements', label: 'Achievements', icon: FaTrophy },
  ];

  const timelineEvents = [
    {
      id: 1,
      category: 'education',
      year: 'Apr 2020',
      title: 'High School — Gitarattan Global School',
      description: 'Completed High School Certification (CBSE) with 94% marks. Rohini, Delhi.',
      icon: FaGraduationCap,
      achievements: ['94% in CBSE High School', 'Developed early interest in computers & tech'],
      tags: ['CBSE', 'Education', 'Delhi']
    },
    {
      id: 2,
      category: 'education',
      year: 'Apr 2021',
      title: 'Senior Secondary — Gitarattan Global School',
      description: 'Completed Senior Secondary Certification (CBSE) with 89% marks. Rohini, Delhi.',
      icon: FaGraduationCap,
      achievements: ['89% in CBSE Senior Secondary', 'Focused on Science & Math'],
      tags: ['CBSE', 'Senior Secondary', 'Delhi']
    },
    {
      id: 3,
      category: 'achievements',
      year: 'Nov 2023',
      title: 'HackBPIT 2023 — Finalist',
      description: 'Advanced to the Final Presentation Round among top-performing teams at HackBPIT 2023.',
      icon: FaTrophy,
      achievements: ['Final Presentation Round qualifier', 'Top-performing team recognition'],
      tags: ['Hackathon', 'HackBPIT', 'Finalist']
    },
    {
      id: 4,
      category: 'achievements',
      year: 'Dec 2023',
      title: 'RAM Dump Collection Tool (C)',
      description: 'Built a CLI tool to capture and structure 1,000+ memory pages for RAM forensics & debugging, supporting systems with 15GB+ physical memory.',
      icon: FaShieldAlt,
      achievements: ['1,000+ memory pages captured', '35% improved scanning efficiency', '2 cross-platform binaries'],
      tags: ['C', 'Forensics', 'Memory Analysis', 'CLI']
    },
    {
      id: 5,
      category: 'education',
      year: 'Aug 2023',
      title: 'B.Tech CSE — Dronacharya College of Engineering',
      description: 'Enrolled in B.Tech Computer Science & Engineering. Gurugram, Haryana. Currently pursuing degree with specialization in cybersecurity.',
      icon: FaGraduationCap,
      achievements: ['B.Tech Computer Science & Engineering', 'Cybersecurity specialization focus'],
      tags: ['B.Tech', 'CSE', 'Dronacharya', 'Gurugram']
    },
    {
      id: 6,
      category: 'career',
      year: 'Aug 2024',
      title: 'Technical Head — CyberCIA Forge',
      description: 'Leading a cybersecurity community of 200+ students. Conducting workshops, CTFs, and hands-on security training. Spearheading collaboration with industry professionals, increasing member engagement and technical event participation by 70%.',
      icon: FaLaptop,
      achievements: ['200+ student community led', 'CTF and workshop leader', '70% increase in event participation'],
      tags: ['Leadership', 'Cybersecurity', 'Community', 'CTF']
    },
    {
      id: 7,
      category: 'achievements',
      year: 'Apr 2025',
      title: 'Hackaccino 2025 — GLITCH Finalist',
      description: 'Reached the Finals at Hackaccino 2025 hosted by Bennett University, competing among 3600+ teams.',
      icon: FaTrophy,
      achievements: ['Top finalist among 3600+ teams', 'Bennett University Hackathon', 'Team GLITCH'],
      tags: ['Hackathon', 'Hackaccino', 'Bennett University', 'Finalist']
    },
    {
      id: 8,
      category: 'career',
      year: 'Jun 2025',
      title: 'Cybersecurity Intern — Haryana Police',
      description: 'Assisted in vulnerability assessment and incident reporting. Analyzed digital evidence and system logs for cybercrime investigations. Gurugram, Haryana.',
      icon: FaShieldAlt,
      achievements: ['Vulnerability assessment & incident reporting', 'Digital evidence analysis', 'Cybercrime investigation support'],
      tags: ['Cybersecurity', 'Haryana Police', 'Internship', 'Forensics']
    },
    {
      id: 9,
      category: 'achievements',
      year: 'Jul 2025',
      title: 'Google Cybersecurity Professional Certificate',
      description: 'Completed 8-course program on Coursera covering threat analysis, SOC, SIEM, incident response, network defense, and security operations.',
      icon: FaAward,
      achievements: ['8-course professional certificate', 'SOC & SIEM coverage', 'Network defense & security ops'],
      tags: ['Google', 'Coursera', 'Certification', 'Cybersecurity']
    },
    {
      id: 10,
      category: 'career',
      year: 'Aug 2025',
      title: 'Digital Forensics Analyst - Enreach Solution',
      description: 'Assisted in digital forensic investigations for high-profile cases in collaboration with DGGI, CBI, DRI, Income Tax Dept, and CCI. Conducted forensic analysis on laptops, mobile phones, external storage, and cloud data.',
      icon: FaLaptop,
      achievements: ['High-profile case investigations', 'Collaborated with CBI, DGGI, CCI', 'Multi-device forensic analysis'],
      tags: ['DFIR', 'Forensics', 'CBI', 'Enreach Solution']
    },
    {
      id: 11,
      category: 'achievements',
      year: 'Feb 2026',
      title: 'ISC2 Certified in Cybersecurity (CC)',
      description: 'Earned the ISC2 CC certification, validating knowledge of cybersecurity principles, incident response, access control, and security best practices.',
      icon: FaAward,
      achievements: ['ISC2 CC Certified', 'Incident response expertise', 'Access control & security best practices'],
      tags: ['ISC2', 'CC', 'Certification', 'Security']
    },
  ];

  const filteredEvents = activeCategory === 'all'
    ? timelineEvents
    : timelineEvents.filter(event => event.category === activeCategory);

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

  return (
    <section id="lifecycle" className="lifecycle">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Journey & Experience
        </motion.h2>

        <motion.div
          className="category-filters"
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
          className="timeline"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {filteredEvents.map((event, index) => (
            <motion.div
              key={event.id}
              className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
              variants={itemVariants}
            >
              <div className="timeline-content">
                <div className="timeline-icon">
                  <event.icon />
                </div>
                <div className="timeline-year">{event.year}</div>
                <h3 className="timeline-title">{event.title}</h3>
                <p className="timeline-description">{event.description}</p>

                <div className="timeline-achievements">
                  <h4>Highlights:</h4>
                  <ul>
                    {event.achievements.map((achievement, idx) => (
                      <li key={idx}>{achievement}</li>
                    ))}
                  </ul>
                </div>

                <div className="timeline-tags">
                  {event.tags.map((tag, idx) => (
                    <span key={idx} className="tag">{tag}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="stats-section"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <h3>Journey Statistics</h3>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon"><FaShieldAlt /></div>
              <div className="stat-number">200+</div>
              <div className="stat-label">Students Mentored</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon"><FaTrophy /></div>
              <div className="stat-number">3600+</div>
              <div className="stat-label">Teams Competed Against</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon"><FaAward /></div>
              <div className="stat-number">2</div>
              <div className="stat-label">Professional Certifications</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon"><FaRocket /></div>
              <div className="stat-number">70%</div>
              <div className="stat-label">Event Participation Growth</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default LifeCycle;
