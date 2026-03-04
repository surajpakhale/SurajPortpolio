import React from "react";
import './index.css';
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaBootstrap,
  FaJava,
  FaGitAlt,
  FaGithub,
  FaDatabase,
} from "react-icons/fa";
import {
  SiSpringboot,
  SiMysql,
  SiMongodb,
  SiPostman,
  
  SiVercel,
} from "react-icons/si";
import "./index.css";

const Skills = () => {
  const skillsData = [
    { icon: <FaHtml5 />, name: "HTML5" },
    { icon: <FaCss3Alt />, name: "CSS3" },
    { icon: <FaJs />, name: "JavaScript" },
    { icon: <FaReact />, name: "React.js" },
    { icon: <FaBootstrap />, name: "Bootstrap" },
    { icon: <FaJava />, name: "Java" },
    { icon: <SiSpringboot />, name: "Spring Boot" },
    { icon: <FaDatabase />, name: "REST APIs" },
    { icon: <SiMysql />, name: "MySQL" },
    { icon: <SiMongodb />, name: "MongoDB" },
    { icon: <FaGitAlt />, name: "Git" },
    { icon: <FaGithub />, name: "GitHub" },
    { icon: <SiPostman />, name: "Postman" },
    
    { icon: <SiVercel />, name: "Vercel" },
  ];

  return (
    <section className="skills-section py-5" id="skills">
      <div className="container">
        <h2 className="text-center mb-5 section-title">My Skills</h2>

        <div className="row g-4 justify-content-center">
          {skillsData.map((skill, index) => (
            <div key={index} className="col-6 col-sm-4 col-md-3 col-lg-2">
              <div className="skill-card text-center">
                <div className="skill-icon">{skill.icon}</div>
                <p className="skill-name">{skill.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;