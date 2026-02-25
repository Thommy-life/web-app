import { useState } from "react";
import {
  FaHome,
  FaUser,
  FaCode,
  FaProjectDiagram,
  FaEnvelope,
  FaDownload,
} from "react-icons/fa";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-container">

        {/* Logo */}
        <div className="logo">
          Marvel <span>Thomas</span>
        </div>

        {/* Navigation */}
        <nav className={`nav ${open ? "open" : ""}`}>
          <a href="#home" className="nav-link home-link"><FaHome /> Home</a>
          <a href="#about" className="nav-link about-link"><FaUser /> About</a>
          <a href="#skills" className="nav-link skills-link"><FaCode /> Skills</a>
          <a href="#projects" className="nav-link projects-link"><FaProjectDiagram /> Projects</a>
          <a href="#resume" className="nav-btn resume-btn"><FaDownload /> Resume</a>

          <a href="#contact" className="nav-btn contact-link">
            <FaEnvelope /> Contact
          </a>
        </nav>

        {/* Mobile Toggle */}
        <div className="menu-toggle" onClick={() => setOpen(!open)}>
          <span></span>
          <span></span>
          <span></span>
        </div>

      </div>
    </header>
  );
}
