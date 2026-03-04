import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { DiOpensource } from "react-icons/di";
import { MdPageview } from "react-icons/md";
import { HiReceiptRefund } from "react-icons/hi2";
import Typed from "typed.js";
import './index.css';
import pdf from '../../assets/newRessume.pdf';
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";
import profile from "../../assets/image/suraj_image.jpg";

const HeroPremium = () => {
  const typedRef = useRef(null);
  const typedInstance = useRef(null);

  useEffect(() => {
    if (!typedRef.current) return;

    typedInstance.current = new Typed(typedRef.current, {
      strings: [
        "Java Full-Stack Developer",
        "React Developer",
        "Problem Solver",
      ],
      typeSpeed: 60,
      backSpeed: 40,
      loop: true,
      showCursor: true,
      cursorChar: "|",
    });

    return () => typedInstance.current?.destroy();
  }, []);

  return (
    <section
      className="container-fluid py-5 hero-section"
      style={{ marginTop: "80px" }}
    >
      <div className="container">
        <div className="row align-items-center gy-5">

          {/* LEFT */}
          <motion.div
            className="col-lg-6"
            initial={{ x: -80, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            {/* NAME */}
            <h1 className="display-5 fw-bold">
              Hi, I'm <span className="gradient-text">Suraj Pakhale</span>
            </h1>

            {/* TYPING */}
            <h3 className="my-3 hero-typing">
              <span ref={typedRef}></span>
            </h3>

            {/* VALUE LINE */}
            <p className="lead hero-value">
              I build fast, responsive, and user-friendly web applications.
            </p>

            {/* LOCATION + STATUS */}
            <div className="d-flex flex-wrap gap-3 mb-3 hero-meta">
              <span>
                <FaMapMarkerAlt className="me-1 mr-1" />
                Nagpur, India
              </span>
              <span className="text-success fw-semibold ml-3">
                <DiOpensource style={{fontSize : "22px"}}  /> Open to Work
              </span>
            </div>

            {/* TECH BADGES */}
            <div className="mb-4 d-flex flex-wrap gap-4">
              {["React", "JavaScript", "Node.js", "MongoDB"].map((tech) => (
                <span key={tech} className="badge tech-badge">
                  {tech}
                </span>
              ))}
            </div>

            {/* CTA BUTTONS */}
            <div className="mt-3 d-flex flex-wrap gap-3">
              <a href={pdf} className="btn btn-primary">
                📄 Download CV
              </a>
              <a href="#projects" className="btn btn-outline-primary">
                <MdPageview style={{fontSize : "22px"}}/> View Projects
              </a>
              <a href="#contact" className="btn btn-success">
               <HiReceiptRefund style={{fontSize : "22px"}} /> Hire Me
              </a>
            </div>

            {/* SOCIAL ICONS */}
            <div className="mt-4 d-flex gap-3 hero-social">
              <a href="https://github.com/surajpakhale" aria-label="GitHub">
                <FaGithub size={22} />
              </a>
              <a href="https://www.linkedin.com/in/suraj-pakhale-9a49b228a" aria-label="LinkedIn">
                <FaLinkedin size={22} />
              </a>
<a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=pakhalesuraj24@gmail.com&su=Portfolio%20Contact&body=Hello%20Suraj"
  target="_blank"
  rel="noreferrer"
  aria-label="Email"
>
  <FaEnvelope size={22} />
</a>
            </div>

            {/* STATS */}
            <div className="row text-center mt-5 g-3 hero-stats">
              <div className="col-4">
                <h5 className="fw-bold">5+</h5>
                <small>Projects</small>
              </div>
              <div className="col-4">
                <h5 className="fw-bold">10+</h5>
                <small>Technologies</small>
              </div>
              <div className="col-4">
                <h5 className="fw-bold">1</h5>
                <small>Internship Exp</small>
              </div>
            </div>
          </motion.div>

          {/* RIGHT */}
          <motion.div
            className="col-lg-6 text-center"
            initial={{ x: 80, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <img
              src={profile}
              className="img-fluid rounded-circle shadow hero-img"
              alt="profile"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroPremium;