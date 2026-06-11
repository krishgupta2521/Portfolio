import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaGlobe } from 'react-icons/fa';
import './Hero.css';

const TYPING_TEXTS = [
  "Cybersecurity Enthusiast",
  "Digital Forensics Analyst",
  "Technical Head @ CyberCIA",
  "Ethical Hacker",
  "Full Stack Developer",
];

const Hero = () => {
  const [currentText, setCurrentText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const typeSpeed = isDeleting ? 50 : 100;
    const pauseTime = 2000;

    const timer = setTimeout(() => {
      if (!isDeleting && currentIndex < TYPING_TEXTS.length) {
        const currentTextToType = TYPING_TEXTS[currentIndex];
        if (currentText.length < currentTextToType.length) {
          setCurrentText(currentTextToType.slice(0, currentText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), pauseTime);
        }
      } else if (isDeleting) {
        if (currentText.length > 0) {
          setCurrentText(currentText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setCurrentIndex((prev) => (prev + 1) % TYPING_TEXTS.length);
        }
      }
    }, typeSpeed);

    return () => clearTimeout(timer);
  }, [currentText, currentIndex, isDeleting]);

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
    <section id="home" className="hero">
      <div className="hero-background">
        <div className="code-rain">
          {Array.from({ length: 50 }).map((_, i) => (
            <div
              key={i}
              className="code-line"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 10}s`,
                animationDuration: `${10 + Math.random() * 20}s`
              }}
            >
              {Array.from({ length: 20 }).map((_, j) => (
                <span key={j} className="code-char">
                  {Math.random() > 0.5 ? '0' : '1'}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="container">
        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="hero-greeting" variants={itemVariants}>
            <span className="terminal-prompt">$</span>
            <span className="greeting-text">Hello, World!</span>
          </motion.div>

          <motion.h1 className="hero-title" variants={itemVariants}>
            I'm{' '}
            <span className="name-highlight">Krish Gupta</span>
          </motion.h1>

          <motion.h2 className="hero-subtitle" variants={itemVariants}>
            <span className="typing-text">
              {currentText}
              <span className="cursor">|</span>
            </span>
          </motion.h2>

          <motion.p className="hero-description" variants={itemVariants}>
            B.Tech CSE student at Dronacharya College of Engineering. Technical Head at CyberCIA Forge, 
            Cybersecurity Intern at Haryana Police, and Digital Forensics Analyst. 
            ISC2 Certified | Google Cybersecurity Professional.
          </motion.p>

          <motion.div className="hero-buttons" variants={itemVariants}>
            <motion.a
              href="#projects"
              className="btn-primary"
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(0, 255, 0, 0.5)" }}
              whileTap={{ scale: 0.95 }}
            >
              <FaCode />
              View My Work
            </motion.a>
            <motion.a
              href="https://mranony.xyz"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaGlobe />
              mranony.xyz
            </motion.a>
          </motion.div>

          <motion.div className="hero-stats" variants={itemVariants}>
            <div className="stat-item">
              <div className="stat-number">200+</div>
              <div className="stat-label">CyberCIA Students</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">4+</div>
              <div className="stat-label">Real Projects</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">2</div>
              <div className="stat-label">Certifications</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">3+</div>
              <div className="stat-label">Internships</div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <div className="terminal-window">
            <div className="terminal-header">
              <div className="terminal-buttons">
                <span className="btn red"></span>
                <span className="btn yellow"></span>
                <span className="btn green"></span>
              </div>
              <span className="terminal-title">krish@portfolio:~$</span>
            </div>
            <div className="terminal-body">
              <div className="terminal-line">
                <span className="prompt">$</span>
                <span className="command">whoami</span>
              </div>
              <div className="terminal-output">krish-gupta // ISC2 CC | Technical Head @ CyberCIA</div>
              <div className="terminal-line">
                <span className="prompt">$</span>
                <span className="command">cat skills.txt</span>
              </div>
              <div className="terminal-output">
                Python, Java, Bash, SQL, JS, HTML/CSS<br/>
                Wireshark, Nmap, Burp Suite, Metasploit<br/>
                Digital Forensics, OSINT, DFIR, SIEM
              </div>
              <div className="terminal-line">
                <span className="prompt">$</span>
                <span className="command">ls certifications/</span>
              </div>
              <div className="terminal-output">
                isc2-cc/  google-cybersecurity/<br/>
                hackaccino-finalist/  hackbpit-finalist/
              </div>
              <div className="terminal-line">
                <span className="prompt">$</span>
                <span className="command">cat contact.txt</span>
              </div>
              <div className="terminal-output">
                📧 krishgupta2521@gmail.com<br/>
                🌐 mranony.xyz
              </div>
              <div className="terminal-line">
                <span className="prompt">$</span>
                <span className="command typing">
                  <span className="cursor">█</span>
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="scroll-indicator"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="scroll-arrow"></div>
        <span>Scroll to explore</span>
      </motion.div>
    </section>
  );
};

export default Hero;
