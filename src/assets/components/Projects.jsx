import React from "react";
import {
  FaUserTie,
  FaDice,
  FaCube,
  FaProjectDiagram,
  FaHtml5,
  FaSass,
  FaCheckCircle,
  FaCalculator,
  FaSyncAlt,
  FaReact,
  FaShoppingCart,
  FaMarkdown,
  FaSearch,
  FaGithub,
  FaExternalLinkAlt
} from "react-icons/fa";
import "./Projects.css";

const projects = [
  {
    name: "My Mentor",
    desc: "My Mento's Biography website",
    repo: "https://github.com/Thommy-life/Marvel.git",
    live: "https://marvelthomas.sigmasystems.co.zw/projects/mento/",
    icon: <FaUserTie size={48} className="project-card-icon" style={{ color: '#00c6ff', background: '#e0eaff' }} />,
  },
  {
    name: "Ludo React",
    desc: "React version of the Ludo game",
    repo: "https://github.com/Thommy-life/ludo-react",
    live: "https://cosmic-tiramisu-f8e724.netlify.app/",
    icon: <FaDice size={48} className="project-card-icon" style={{ color: '#eab308', background: '#fffbe6' }} />,
  },
  {
    name: "The Box",
    desc: "Creative CSS showcase project",
    repo: "https://github.com/Thommy-life/the-box",
    live: "https://marvelthomas.sigmasystems.co.zw/projects/box/",
    icon: <FaCube size={48} className="project-card-icon" style={{ color: '#a259fa', background: '#f3e8ff' }} />,
  },
  {
    name: "Mixins",
    desc: "Mixins showcase project",
    repo: "https://github.com/Thommy-life/mixins",
    live: "https://marvelthomas.sigmasystems.co.zw/projects/mixins/",
    icon: <FaProjectDiagram size={48} className="project-card-icon" style={{ color: '#fbbf24', background: '#fff7e6' }} />,
  },
  {
    name: "Personal Profile HTML",
    desc: "Simple profile page built with HTML only",
    repo: "https://github.com/Thommy-life/Personal-Biography-html",
    live: "https://marvelthomas.sigmasystems.co.zw/projects/personal-biography/",
    icon: <FaHtml5 size={48} className="project-card-icon" style={{ color: '#e34c26', background: '#fff3e0' }} />,
  },
  {
    name: "Bootstrap-SASS",
    desc: "Responsive website using Bootstrap & SASS",
    repo: "https://github.com/Thommy-life/bootstrap-sass",
    live: "https://marvelthomas.sigmasystems.co.zw/projects/portofolio/",
    icon: <FaSass size={48} className="project-card-icon" style={{ color: '#cd6799', background: '#fff0f6' }} />,
  },
  {
    name: "Age Checker",
    desc: "JavaScript age validation tool",
    repo: "https://github.com/Thommy-life/age-checker",
    live: "https://marvelthomas.sigmasystems.co.zw/projects/age-checker/",
    icon: <FaCheckCircle size={48} className="project-card-icon" style={{ color: '#10b981', background: '#e6fff7' }} />,
  },
  {
    name: "Tip Calculator",
    desc: "Interactive tip splitting calculator app",
    repo: "https://github.com/Thommy-life/tip-calculator",
    live: "https://marvelthomas.sigmasystems.co.zw/projects/tip-calculator/",
    icon: <FaCalculator size={48} className="project-card-icon" style={{ color: '#6366f1', background: '#eef2ff' }} />,
  },
  {
    name: "Loop",
    desc: "JavaScript loops & arrays practice project",
    repo: "https://github.com/Thommy-life/loop",
    live: "https://marvelthomas.sigmasystems.co.zw/projects/loop/",
    icon: <FaSyncAlt size={48} className="project-card-icon" style={{ color: '#f472b6', background: '#fff0f6' }} />,
  },
  {
    name: "Ludo",
    desc: "Simple JavaScript Ludo game",
    repo: "https://github.com/Thommy-life/ludo",
    live: "https://marvelthomas.sigmasystems.co.zw/projects/ludo/",
    icon: <FaDice size={48} className="project-card-icon" style={{ color: '#f59e42', background: '#fffbe6' }} />,
  },
  {
    name: "Biography with React",
    desc: "First React project",
    repo: "https://github.com/Thommy-life/react-app",
    live: "https://deluxe-pie-5f8daf.netlify.app/",
    icon: <FaReact size={48} className="project-card-icon" style={{ color: '#61dafb', background: '#e0f7fa' }} />,
  },
  {
    name: "E Commerce",
    desc: "Full-stack e-commerce application",
    repo: "https://github.com/Thommy-life/volt-haven",
    live: "https://gentle-gumption-78c37b.netlify.app/",
    icon: <FaShoppingCart size={48} className="project-card-icon" style={{ color: '#00f260', background: '#e6fff7' }} />,
  },
  {
    name: "Markdown",
    desc: "Markdown preview project",
    repo: "https://github.com/Thommy-life/markdown",
    live: "https://luminous-taffy-4264ab.netlify.app/",
    icon: <FaMarkdown size={48} className="project-card-icon" style={{ color: '#232946', background: '#e0eaff' }} />,
  },
  {
    name: "Github API Finder",
    desc: "Search and explore GitHub users and repositories",
    repo: "https://github.com/Thommy-life/git-api-finder",
    live: "https://strong-crisp-61190b.netlify.app/",
    icon: <FaSearch size={48} className="project-card-icon" style={{ color: '#2563eb', background: '#e0eaff' }} />,
  },
];

const Projects = () => {
  return (
    <section className="projects-section" id="projects">
      <h2 className="projects-title">My Projects</h2>
      <div className="projects-cards-wrapper">
        {projects.map((proj, index) => (
          <div className="project-card" key={index}>
            <div className="project-card-img-wrap">
              <span className="project-card-icon">{proj.icon}</span>
            </div>
            <div className="project-card-content">
              <h3 className="project-card-title">{proj.name}</h3>
              <p className="project-card-desc">{proj.desc}</p>
              <div className="project-card-links">
                {proj.repo ? (
                  <a
                    href={proj.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-card-link"
                  >
                    <FaGithub style={{ marginRight: '6px' }} /> Repo
                  </a>
                ) : (
                  <span className="project-card-link disabled">
                    <FaGithub style={{ marginRight: '6px' }} /> Repo
                  </span>
                )}
                {proj.live ? (
                  <a
                    href={proj.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-card-link live"
                  >
                    <FaExternalLinkAlt style={{ marginRight: '6px' }} /> Live
                  </a>
                ) : (
                  <span className="project-card-link live disabled">
                    <FaExternalLinkAlt style={{ marginRight: '6px' }} /> Live
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div
        className="more-info-btn-wrap"
        style={{ textAlign: "center", margin: "2rem 0" }}
      >
        <a
          href="https://marvelthomas.sigmasystems.co.zw/"
          target="_blank"
          rel="noopener noreferrer"
          className="more-info-btn surge-btn"
        >
          More Info
        </a>
      </div>
    </section>
  );
};

export default Projects;
