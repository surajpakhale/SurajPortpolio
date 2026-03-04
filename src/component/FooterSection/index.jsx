import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";


const Footer = () => {
  return (
    <footer className="text-center py-4 glass mt-5">
      <div className="container">

        <h5 className="gradient-text">Suraj Pakhale</h5>

        <div className="my-3">
          <a href="https://github.com/surajpakhale" className="me-3 text-decoration-none">
            <FaGithub size={22} />
          </a>
          <a href="https://www.linkedin.com/in/suraj-pakhale-9a49b228a" className="me-3 text-decoration-none">
            <FaLinkedin size={22} />
          </a>
          <a href="mailto:pakhalesuraj24@gmail.com" className="text-decoration-none">
            <FaEnvelope size={22} />
          </a>

        </div>

        <small>© 2026 Suraj Pakhale. All rights reserved.</small>

      </div>
    </footer>
  );
};

export default Footer;