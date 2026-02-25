import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaCode,
  FaLaptopCode,
} from "react-icons/fa";
import { SiSass, SiBootstrap } from "react-icons/si";

export default function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">

        <motion.h2
          className="skills-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          My Skills
        </motion.h2>

        <motion.p
          className="skills-subtitle"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Technologies and skills I use to design and build modern, fast and responsive web applications.
        </motion.p>

        <div className="skills-grid">

          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              className="skill-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.07 }}
              whileHover={{ scale: 1.06 }}
            >
              <span className="skill-icon">{skill.icon}</span>
              <h4>{skill.name}</h4>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}

/* Your real skills */
const skills = [
  { name: "Computer Literacy", icon: <FaLaptopCode /> },
  { name: "Coding", icon: <FaCode /> },
  { name: "HTML5", icon: <FaHtml5 /> },
  { name: "CSS3", icon: <FaCss3Alt /> },
  { name: "JavaScript", icon: <FaJs /> },
  { name: "Sass", icon: <SiSass /> },
  { name: "Bootstrap", icon: <SiBootstrap /> },
  { name: "React", icon: <FaReact /> },
];
