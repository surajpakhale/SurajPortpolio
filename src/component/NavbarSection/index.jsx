import React, { useEffect, useState } from "react";
import { FaMoon, FaSun, FaBars } from "react-icons/fa";
import { motion } from "framer-motion";
import './index.css';

const Navbar = ({ darkMode, setDarkMode }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // 🔥 shadow on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 🌙 toggle theme
  const toggleTheme = () => {
    document.body.classList.toggle("dark");
    setDarkMode(!darkMode);
  };

  // 🎨 dynamic classes
  const textColor = darkMode ? "text-white" : "text-white";
  const btnStyle = darkMode
    ? "btn-outline-light"
    : "btn-outline-dark";

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`navbar navbar-expand-lg fixed-top ${
        scrolled ? "glass shadow-lg" : "glass"
      }`}
    >
      <div className="container d-flex justify-content-evenly ">

        {/* 🔷 Brand */}
        <a className={`navbar-brand fw-bold fs-4 gradient-text`} href="#">
         <h2> Suraj.dev</h2>
        </a>

        {/* 📱 Mobile Toggle */}
        <button
          className="navbar-toggler border-0 "
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <FaBars color={darkMode ? "white" : "white"} size={22} />
        </button>

        {/* 🔗 Menu */}
        <div className={`collapse navbar-collapse ${menuOpen ? "show" : ""}`}>
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-10 d-flex justify-content-evenly ">

            <li className="nav-item ">
              <a className={`nav-link fw-semibold nav-hover  ${textColor}`} href="#about">
                About
              </a>
            </li>

            <li className="nav-item">
              <a className={`nav-link fw-semibold nav-hover ${textColor}`} href="#skills">
                Skills
              </a>
            </li>

            <li className="nav-item">
              <a className={`nav-link fw-semibold nav-hover ${textColor}`} href="#projects">
                Projects
              </a>
            </li>

            <li className="nav-item">
              <a className={`nav-link fw-semibold nav-hover ${textColor}`} href="#contact">
                Contact
              </a>
            </li>

            {/* 🌙 Toggle */}
            <li className="nav-item ms-lg-3">
              <button
                className={`btn btn-sm ${btnStyle} rounded-pill px-3`}
                onClick={toggleTheme}
              >
                {darkMode ? <FaSun /> : <FaMoon />}
              </button>
            </li>

          </ul>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;