import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Mail,
  Code2,
  BriefcaseBusiness,
  Menu,
  X,
} from "lucide-react";
import { portfolioData } from "./data/portfolioData";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import ExperienceEducationSection from "./components/ExperienceEducationSection";
import ContactSection from "./components/ContactSection";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = ["Home", "About", "Skills", "Projects", "Experience", "Contact"];
  const { profile } = portfolioData;

  return (
    <main className="portfolio">
      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="logo">
          S<span>.</span>
        </a>

        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
            >
              {link}
            </a>
          ))}
        </div>

        <a href="#contact" className="nav-contact">
          Let&apos;s Talk <ArrowRight size={16} />
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-background">
          <div className="orange-glow"></div>
          <div className="grid-pattern"></div>
        </div>

        <div className="hero-content">
          <motion.div
            className="availability"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="status-dot"></span>
            AVAILABLE FOR OPPORTUNITIES
          </motion.div>

          <motion.p
            className="hero-intro"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            HELLO, I&apos;M SOUMAJIT SAIN
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            BUILDING
            <br />
            <span>IDEAS</span> INTO
            <br />
            <span className="outline-text">REALITY.</span>
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            I&apos;m a developer passionate about creating innovative digital
            experiences through software development, intelligent technology and
            creative problem-solving.
          </motion.p>

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <a href="#projects" className="primary-btn">
              Explore My Work <ArrowRight size={18} />
            </a>

            <a href="#contact" className="secondary-btn">
              <Mail size={18} /> Get In Touch
            </a>
          </motion.div>

          {/* SOCIAL LINKS */}
          <motion.div
            className="social-links"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Code2 />
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <BriefcaseBusiness />
            </a>

            <a href={`mailto:${profile.email}`} aria-label="Email">
              <Mail />
            </a>
          </motion.div>
        </div>

        {/* RIGHT VISUAL */}
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.8, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          <div className="visual-orbit orbit-one"></div>
          <div className="visual-orbit orbit-two"></div>

          <div className="visual-card">
            <div className="card-top">
              <span className="card-dot"></span>
              <span>DEVELOPER_PROFILE.exe</span>
              <span>01</span>
            </div>

            <div className="code-icon">
              <Code2 size={65} strokeWidth={1.3} />
            </div>

            <div className="code-lines">
              <p>
                <span>const</span> developer = {"{"}
              </p>
              <p>
                &nbsp;&nbsp;name: <span>&quot;Soumajit&quot;</span>,
              </p>
              <p>
                &nbsp;&nbsp;passion: <span>&quot;Innovation&quot;</span>,
              </p>
              <p>
                &nbsp;&nbsp;mindset: <span>&quot;Build &amp; Learn&quot;</span>
              </p>
              <p>{"}"}</p>
            </div>

            <div className="card-bottom">
              <span>STATUS: BUILDING THE FUTURE</span>
              <span className="card-status"></span>
            </div>
          </div>

          <div className="floating-tag tag-one">
            <span>01</span> CODE
          </div>

          <div className="floating-tag tag-two">
            <span>02</span> CREATE
          </div>

          <div className="floating-tag tag-three">
            <span>03</span> INNOVATE
          </div>
        </motion.div>

        {/* SCROLL INDICATOR */}
        <a href="#about" className="scroll-indicator">
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown size={16} />
        </a>

        <div className="hero-number">01 / 07</div>
      </section>

      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceEducationSection />
      <ContactSection />
    </main>
  );
}

export default App;