import { motion } from "framer-motion";
import Marvel from "../Images/Marvel.png?url";

export default function Banner() {
  return (
    <section className="banner" id="home">
      <div className="banner-container">

        {/* Left Content */}
        <motion.div
          className="banner-text"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="banner-badge">Hello, I'm</span>

          <h1 className="banner-title">
            Marvel <span>Thomas</span>
          </h1>

          <p className="banner-subtitle">
            Web Designer • Front-End Developer • Creative Technologist
          </p>

          <p className="banner-desc">
            I design and build modern, responsive web experiences using React and
            clean UI principles, focused on performance, usability, and visual
            elegance.
          </p>

          <div className="banner-buttons">
            <a href="#projects" className="btn primary">View Work</a>
            <a href="#contact" className="btn outline">Contact Me</a>
          </div>
        </motion.div>

        {/* Right Content */}
        <motion.div
          className="banner-image"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <img src={Marvel} alt="Marvel Thomas" />
        </motion.div>

      </div>
    </section>
  );
}
