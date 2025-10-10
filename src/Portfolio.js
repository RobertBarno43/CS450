import { Component } from 'react';
import './Portfolio.css';
import pic2 from "./Images/dachshund_placeholder.jpg";
import pic3 from "./Images/Italian-Greyhound_placeholder.jpg";



class Portfolio extends Component {
  constructor(props) {
    super(props);
    this.state = {
      projects: [
        {
          project_image: pic2,
          title: "E-commerce Website",
          description: "A full-stack e-commerce platform built with React and Node.js",
          technologies: ["React", "Node.js", "MongoDB", "CSS3"],
        },
        {
          project_image: pic3,
          title: "Task Management App",
          description: "A collaborative task management application with real-time updates",
          technologies: ["React", "Socket.io", "Express", "PostgreSQL"],
        },
      ]
    };
  }


  handleButtonClick = (projectTitle, buttonType) => {
    alert(`${buttonType} button clicked for ${projectTitle}`);
  };


  render() {
    return (
      <section className="portfolio-section">
        <h3 className="portfolio-title">Portfolio</h3>
        <div className="portfolio-container">
          {this.state.projects.map((project, idx) => (
            <div className="project-card" key={idx}>
              <div className="project-image-wrap">
                <img
                  src={project.project_image || "/project_placeholder.jpg"}
                  alt={project.title}
                  className="project-image"
                />
              </div>
              <div className="project-content">
                <h4 className="project-title">{project.title}</h4>
                <p className="project-description">{project.description}</p>
                <div className="project-tech-list">
                  {project.technologies.map((tech, techIdx) => (
                    <span className="project-tech" key={techIdx}>{tech}</span>
                  ))}
                </div>
                <div className="project-buttons">
                  <button
                    className="project-btn"
                    onClick={() => this.handleButtonClick(project.title, "View Code")}
                  >
                    View Code
                  </button>
                  <button
                    className="project-btn project-btn-live"
                    onClick={() => this.handleButtonClick(project.title, "Live Demo")}
                  >
                    Live Demo
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }
}


export default Portfolio;

