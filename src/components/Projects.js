import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaCode, FaShieldAlt, FaRocket, FaBrain } from 'react-icons/fa';
import './Projects.css';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'All Projects', icon: FaCode },
    { id: 'security', label: 'Security', icon: FaShieldAlt },
    { id: 'forensics', label: 'Forensics', icon: FaBrain },
    { id: 'ai', label: 'AI/ML', icon: FaRocket },
    { id: 'tools', label: 'Tools', icon: FaCode },
  ];

  const projects = [
    {
      id: 1,
      title: 'CyberShell',
      category: 'security',
      description: 'A unified cybersecurity toolkit with 20+ modules, used by 200+ learners and analysts. Features tool summaries, payload generation, packet analysis, command explanation, hashing, and OSINT automation. Containerized 8+ security modules using Docker microservices.',
      technologies: ['React.js', 'Node.js', 'Python', 'MongoDB', 'Docker'],
      features: [
        '20+ integrated security modules',
        'Docker microservices — 95% reduced system interference',
        'Used by 200+ learners & analysts',
        'Payload generation, packet analysis, OSINT automation'
      ],
      github: 'https://github.com/krishgupta2521',
      demo: 'https://mranony.xyz',
      status: 'completed',
      year: 'Oct 2025'
    },
    {
      id: 2,
      title: 'UFDR Forensic Analysis Tool',
      category: 'forensics',
      description: 'AI-based forensic automation system processing UFDR reports of 50K+ artifacts (chats, contacts, logs, browser data) to generate actionable insights within 60 seconds. Features 10+ REST APIs, role-based dashboards for Investigators and Clients, reducing manual analysis time by 40+ hours per case.',
      technologies: ['Python', 'NLP', 'UFDR', 'Cellebrite UFED', 'MongoDB', 'REST API'],
      features: [
        '50K+ artifacts processed per report',
        '10+ REST APIs for automated evidence extraction',
        '40+ hrs saved per case via role-based dashboards',
        'Recognized as one of most efficient UFDR analysis tools'
      ],
      github: 'https://github.com/krishgupta2521',
      demo: 'https://mranony.xyz',
      status: 'completed',
      year: 'Sep 2025'
    },
    {
      id: 3,
      title: 'OreSense AI — LCA Automation Tool',
      category: 'ai',
      description: 'AI-driven Life Cycle Assessment (LCA) tool for the mining sector to evaluate environmental impact across ore extraction, processing, and logistics stages. Implemented automated sustainability scoring and compliance reporting aligned with global ESG & LCA standards. Reduced LCA reporting effort by 80%.',
      technologies: ['Python', 'ML', 'LangChain', 'OpenAI API'],
      features: [
        '80% reduction in LCA reporting effort',
        'Automated sustainability scoring & ESG compliance',
        '65% improved evaluation accuracy',
        'End-to-end workflow automation for rapid insights'
      ],
      github: 'https://github.com/krishgupta2521',
      demo: 'https://mranony.xyz',
      status: 'completed',
      year: 'Oct 2025'
    },
    {
      id: 4,
      title: 'RAM Dump Collection Tool',
      category: 'tools',
      description: 'CLI tool to capture and structure 1,000+ memory pages for RAM forensics and debugging, supporting systems with 15GB+ physical memory. Improved memory scanning efficiency by 35% using optimized page iteration. Produced 2 cross-platform binaries for Windows and Linux forensic triage.',
      technologies: ['C'],
      features: [
        '1,000+ memory pages captured & structured',
        '35% improved scanning efficiency',
        '2 cross-platform binaries (Windows & Linux)',
        'Supports 15GB+ physical memory systems'
      ],
      github: 'https://github.com/krishgupta2521',
      demo: 'https://github.com/krishgupta2521',
      status: 'completed',
      year: 'Dec 2023'
    },
  ];

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter(project => project.category === activeFilter);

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

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'security': return <FaShieldAlt />;
      case 'forensics': return <FaBrain />;
      case 'ai': return <FaRocket />;
      case 'tools': return <FaCode />;
      default: return <FaCode />;
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'security': return '#00ff41';
      case 'forensics': return '#00d4ff';
      case 'ai': return '#ff6b35';
      case 'tools': return '#a855f7';
      default: return '#00ff41';
    }
  };

  return (
    <section id="projects" className="projects">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Featured Projects
        </motion.h2>

        <motion.div
          className="project-filters"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {filters.map((filter) => (
            <motion.button
              key={filter.id}
              className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <filter.icon />
              {filter.label}
            </motion.button>
          ))}
        </motion.div>

        <motion.div
          className="projects-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          key={activeFilter}
        >
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              className="project-card"
              variants={itemVariants}
              whileHover={{ scale: 1.02, rotateY: 2 }}
              transition={{ duration: 0.3 }}
            >
              <div className="project-image">
                <div className="project-placeholder" style={{ borderColor: getCategoryColor(project.category) }}>
                  <div className="project-cat-icon" style={{ color: getCategoryColor(project.category) }}>
                    {getCategoryIcon(project.category)}
                  </div>
                  <span>{project.title}</span>
                </div>
                <div className="project-status">
                  <span className={`status-badge ${project.status}`}>
                    {project.status === 'completed' ? 'Completed' : 'In Progress'}
                  </span>
                </div>
              </div>

              <div className="project-content">
                <div className="project-header">
                  <h3 className="project-title">{project.title}</h3>
                  <span className="project-year">{project.year}</span>
                </div>

                <p className="project-description">{project.description}</p>

                <div className="project-features">
                  <h4>Key Highlights:</h4>
                  <ul>
                    {project.features.slice(0, 3).map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>
                </div>

                <div className="project-technologies">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="tech-tag">{tech}</span>
                  ))}
                </div>

                <div className="project-links">
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link github"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <FaGithub />
                    Code
                  </motion.a>
                  <motion.a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link demo"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <FaExternalLinkAlt />
                    Demo
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="projects-cta"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <h3>Interested in collaborating?</h3>
          <p>I'm always open to discussing new cybersecurity projects, forensics challenges, and opportunities.</p>
          <motion.a
            href="https://github.com/krishgupta2521"
            target="_blank"
            rel="noopener noreferrer"
            className="cta-button"
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(0, 255, 0, 0.5)" }}
            whileTap={{ scale: 0.95 }}
          >
            <FaRocket />
            View All Projects on GitHub
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
