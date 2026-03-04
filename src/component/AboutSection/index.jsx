import React from "react";
import './index.css';
import school from '../../assets/image/10th.jpeg';
import collage from '../../assets/image/collage.jpg';

const About = () => {
  return (
    <section className="container py-5" id="about">
      <h2 className="text-center mb-4 section-title">About Me</h2>

      {/* ===== ABOUT CARD ===== */}
      <div className="card about-card shadow p-4 mb-5">
        <p>
          I am <b>Suraj Pakhale</b>, a dedicated B.Tech Computer Science and
          Engineering student with a strong passion for Java full-stack
          development. I enjoy transforming ideas into responsive and
          user-friendly web applications using modern technologies.
        </p>

        <p>
          Currently, I am focused on strengthening my skills in HTML, CSS,
          JavaScript, React, and backend development. I have built several
          projects such as a Travel Blog and Student Placement Portal.
        </p>

        <div className="mt-3">
          <b>Core Strengths:</b>
          <ul className="strength-list">
            <li>REST API Integration</li>
            <li>Clean and Maintainable Code</li>
            <li>Quick Learning & Adaptability</li>
            <li>Strong Problem-Solving Mindset</li>
          </ul>
        </div>
      </div>

      {/* ===== EDUCATION ===== */}
      <h2 className="text-center mb-4 section-title">Education</h2>

      <div className="row g-4">

        {/* 10th */}
        <div className="col-md-4">
          <div className="edu-card shadow">
            <img
              src={school}
              alt="10th School"
              className="edu-img"
            />
            <div className="edu-body">
              <h5>10th Grade</h5>
              <p className="edu-name">Little Step Higher Secondary School Borgaon</p>
              <p>Passout Year: 2020</p>
              <p className="grade">Grade: 85%</p>
            </div>
          </div>
        </div>

        {/* 12th */}
        <div className="col-md-4">
          <div className="edu-card shadow">
            <img
              src={school}
              alt="12th School"
              className="edu-img"
            />
            <div className="edu-body">
              <h5>12th Grade</h5>
              <p className="edu-name">Little Step Higher Secondary School Borgaon</p>
              <p>Passout Year: 2022</p>
              <p className="grade">Grade: 74%</p>
            </div>
          </div>
        </div>

        {/* B.Tech */}
        <div className="col-md-4">
          <div className="edu-card shadow">
            <img
              src={collage}
              alt="Engineering College"
              className="edu-img"
            />
            <div className="edu-body">
              <h5>B.Tech CSE</h5>
              <p className="edu-name">S B Jain Institute Of Technology Management & Research Nagpur</p>
              <p>Passout Year: 2025</p>
              <p className="grade">CGPA: 7.7</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;