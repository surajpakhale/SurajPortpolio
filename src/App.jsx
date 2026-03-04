import React, { useState } from "react";
import Navbar from "./component/NavbarSection";
import HeroPremium from "./component/HeroSection";
import About from "./component/AboutSection";
import Skills from "./component/SkillsSection";
import Projects from "./component/ProjectSection";
import Resume from "./component/ResumeSection";
import Contact from "./component/ContactSection";
import Footer from "./component/FooterSection";
import './App.css';

function App() {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <HeroPremium />
      <About />
      <Skills />
      <Projects />
      <Resume />
      <Contact />
      <Footer />
    </>
  );
}

export default App;