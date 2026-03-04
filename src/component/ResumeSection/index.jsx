import React from "react";
import { MdEmail } from "react-icons/md";
import { FaLinkedin } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa6";
import "./index.css";
import { MdPageview } from "react-icons/md";
import pdf from '../../assets/newRessume.pdf';

const Resume = () => {
  return (
    <section className="resume-section py-5" id="resume">
      <div className="container text-center">

        <h2 className="mb-4 fw-bold gradient-text">My Resume</h2>

        {/* Buttons */}
        <div className="d-flex flex-wrap justify-content-center gap-3 mb-4">

          <a
            href={pdf}
            className="btn btn-primary px-4 py-2 fw-semibold"
            download
          >
            📄 Download CV
          </a>

          <a
            href={pdf}
            target="_blank"
            rel="noreferrer"
            className="btn btn-view px-4 py-2 fw-semibold"
          >
            <MdPageview  style={{fontSize : "25px" , marginRight :"4px"}}/>View Resume
          </a>

          <a
            href="https://linktr.ee/pakhalesuraj24"
            target="_blank"
            rel="noreferrer"
            className="btn btn-success px-4 py-2 fw-semibold"
          >
            🔗 Visit My Linktree
          </a>
        </div>

        {/* Card */}
        <div className="resume-card mx-auto p-4">

          <div className="row g-3">
            <div className="col-12 col-sm-6">
              <p className="highlight-item">🎓 B.Tech CSE</p>
            </div>
            <div className="col-12 col-sm-6">
              <p className="highlight-item">💻 Java Full-Stack Developer</p>
            </div>
            <div className="col-12 col-sm-6">
              <p className="highlight-item">🚀 5+ Projects Completed</p>
            </div>
            <div className="col-12 col-sm-6">
              <p className="highlight-item">📍 Nagpur, India</p>
            </div>
          </div>

          <hr className="divider" />

          {/* Quick Actions */}
          <div className="d-flex flex-wrap justify-content-center gap-3 mt-3">
            <a href="mailto:pakhalesuraj24@email.com" className="btn btn-outline-primary btn-sm">
              <MdEmail /> Email Me
            </a>

            <a href="https://www.linkedin.com/in/suraj-pakhale-9a49b228a" target="_blank" rel="noreferrer"
              className="btn btn-outline-info btn-sm">
             <FaLinkedin /> LinkedIn
            </a>

            <a href="https://github.com/surajpakhale" target="_blank" rel="noreferrer"
              className="btn btn-outline-secondary btn-sm">
             <FaGithub /> GitHub
            </a>
          </div>

          <small className="updated-text d-block mt-3">
            Resume last updated: Feb 2026
          </small>

        </div>
      </div>
    </section>
  );
};

export default Resume;