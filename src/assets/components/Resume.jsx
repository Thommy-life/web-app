import { motion } from "framer-motion";
import { FaFileDownload, FaBriefcase, FaGraduationCap, FaTrophy, FaCheckCircle } from "react-icons/fa";

export default function Resume() {
  const experiences = [
    {
      role: "Senior Front-End Developer",
      company: "Tech Company Inc.",
      period: "2022 - Present",
      description: "Leading UI development and mentoring junior developers"
    },
    {
      role: "Full-Stack Developer",
      company: "Digital Solutions Ltd.",
      period: "2020 - 2022",
      description: "Built scalable web applications using React and Node.js"
    },
    {
      role: "Junior Developer",
      company: "StartUp Hub",
      period: "2019 - 2020",
      description: "Developed responsive websites with HTML, CSS, and JavaScript"
    }
  ];

  const education = [
    {
      degree: "Bachelor of Science in Computer Science",
      school: "University of Technology",
      year: "2019"
    },
    {
      degree: "Advanced React & JavaScript Certification",
      school: "Online Learning Platform",
      year: "2021"
    }
  ];

  const achievements = [
    "Increased web performance by 40%",
    "Led team of 5 developers",
    "Published 10+ technical articles",
    "Contributed to open-source projects"
  ];

  return (
    <section className="resume-section" id="resume">
      <div className="resume-container">
        <motion.h2
          className="resume-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          My Resume
        </motion.h2>

        {/* Download Button */}
        <motion.div
          className="resume-download-box"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <a href="#" className="download-btn">
            <FaFileDownload /> Download Full Resume
          </a>
        </motion.div>

        {/* Experience Section */}
        <motion.div
          className="resume-section-box"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="resume-section-header">
            <FaBriefcase className="section-icon" />
            <h3>Experience</h3>
          </div>
          
          <div className="experience-timeline">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                className="timeline-item"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ translateX: 8 }}
              >
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <h4>{exp.role}</h4>
                  <p className="company">{exp.company}</p>
                  <p className="period">{exp.period}</p>
                  <p className="description">{exp.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Education Section */}
        <motion.div
          className="resume-section-box"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="resume-section-header">
            <FaGraduationCap className="section-icon" />
            <h3>Education</h3>
          </div>

          <div className="education-grid">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                className="education-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.03 }}
              >
                <h4>{edu.degree}</h4>
                <p className="school">{edu.school}</p>
                <span className="year">{edu.year}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Achievements Section */}
        <motion.div
          className="resume-section-box"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="resume-section-header">
            <FaTrophy className="section-icon" />
            <h3>Achievements & Highlights</h3>
          </div>

          <div className="achievements-grid">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                className="achievement-item"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <FaCheckCircle className="check-icon" />
                <p>{achievement}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
