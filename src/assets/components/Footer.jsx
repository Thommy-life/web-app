import { FaGithub, FaLinkedin, FaEnvelope, FaHome, FaUser, FaCode, FaProjectDiagram } from "react-icons/fa";
import { SiX } from "react-icons/si";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">

        {/* Branding */}
        <div className="footer-brand">
          <h3>Marvel <span>Thomas</span></h3>
          <p>
            Front-End Developer & UI Designer building modern, responsive and
            user-focused web experiences.
          </p>
        </div>

        {/* Navigation */}
        <div className="footer-links">
          <h4>Quick Links</h4>
          <a href="#home" className="footer-link home-link"><FaHome /> Home</a>
          <a href="#about" className="footer-link about-link"><FaUser /> About</a>
          <a href="#skills" className="footer-link skills-link"><FaCode /> Skills</a>
          <a href="#projects" className="footer-link projects-link"><FaProjectDiagram /> Projects</a>
          <a href="#contact" className="footer-link contact-link"><FaEnvelope /> Contact</a>
        </div>

        {/* Social */}
        <div className="footer-social">
          <h4>Connect</h4>
          <div className="social-icons">
            <a href="#" className="social-icon github"><FaGithub /></a>
            <a href="#" className="social-icon linkedin"><FaLinkedin /></a>
            <a href="#" className="social-icon x"><SiX /></a>
            <a href="#" className="social-icon email"><FaEnvelope /></a>
          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Marvel Thomas. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
