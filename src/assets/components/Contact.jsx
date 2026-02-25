import { motion } from "framer-motion";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaPaperPlane, FaProjectDiagram } from "react-icons/fa";

export default function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <motion.h2
          className="contact-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Get In Touch
        </motion.h2>

        <motion.p
          className="contact-subtitle"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Have a project in mind or want to collaborate? Let’s talk.
        </motion.p>

        <motion.div
          className="contact-content"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >

          {/* Contact Info */}
          <div className="contact-info">

            <div className="contact-item">
              <FaEnvelope className="contact-icon" />
              <div>
                <h4>Email</h4>
                <p>thomasmarvel503@gmail.com</p>
              </div>
            </div>

            <div className="contact-item">
              <FaPhone className="contact-icon" />
              <div>
                <h4>Phone</h4>
                <p>+263 (78) 134-0084</p>
              </div>
            </div>

            <div className="contact-item">
              <FaProjectDiagram className="contact-icon project-icon" />
              <div>
                <h4>Mixins / Projects</h4>
                <p>Link to Projects</p>
              </div>
            </div>

            <div className="contact-item">
              <FaMapMarkerAlt className="contact-icon location-icon" />
              <div>
                <h4>Location</h4>
                <p>Available for Remote Work 🌍</p>
              </div>
            </div>

          </div>

          {/* Contact Form */}
          <form className="contact-form">

            <div className="input-group">
              <input type="text" required />
              <label>Your Name</label>
            </div>

            <div className="input-group">
              <input type="email" required />
              <label>Email Address</label>
            </div>

            <div className="input-group">
              <textarea rows="5" required></textarea>
              <label>Your Message</label>
            </div>

            <button type="submit" className="contact-btn">
              <FaPaperPlane /> Send Message
            </button>

          </form>

        </motion.div>
      </div>
    </section>
  );
}
