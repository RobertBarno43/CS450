import React from 'react';
import './About.css';


function About() {
  const profile = {
    description: `Hello, I'm a student at NJIT with a passion for computer science and web development. I enjoy creating dynamic and responsive web applications, and I'm always eager to learn new technologies and improve my skills.`,
  };


  const skills = [
    "JavaScript",
    "React",
    "Node.js",
    "CSS",
    "HTML",
    "Git"
  ];


  return (
  <section id="about" className="about-section">
   <h3 className="info-title">About Me</h3>
      <div className="about-container">
        <div className="about-photo">
          <img
            src="https://ui-avatars.com/api/?name=Profile&background=7851a9&color=fff&rounded=true"
            alt="Profile"
            className="profile-image"
          />
        </div>
        <div className="about-info">
         
          <p className="about-description">{profile.description}</p>


          <div className="about-block">
            <h3 className="section-title">Skills & Technologies</h3>
            <div className="skill-list">
              {skills.map((skill, idx) => (
                <span key={idx} className="skill-item">{skill}</span>
              ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);
}


export default About;

