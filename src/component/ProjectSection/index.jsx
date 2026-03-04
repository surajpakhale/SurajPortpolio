import React from "react";
import { FaLink } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa";
import "./index.css";

import job1 from "../../assets/image/job1.jpg";
import login1 from "../../assets/image/login1.jpg";
import student1 from "../../assets/image/student1.jpg";
import mini1 from "../../assets/image/mini1.jpg";
import travel1 from "../../assets/image/travel1.jpg";

const Projects = () => {
  return (
    <section className="projects-section py-5" id="projects">
      <div className="container">
        <h2 className="text-center section-title mb-5">My Projects</h2>

        <div className="row g-4">

          {/* ===== Project 1 ===== */}
          <div className="col-lg-6">
            <div className="project-card h-100">

              {/* Single Image */}
              <div className="project-image-wrapper">
                <img src={job1} alt="Job Application" />
              </div>
              <br></br>

              {/* Content */}
              <div className="project-content">
                <h5 className="project-title">Job Application Portal</h5>

                <p className="project-desc">
                  Developed a responsive job portal with search, filter, and job detail features
Integrated protected routes with authentication using JWT tokens and cookies
Implemented employment type and salary filters with dynamic API fetching
Built detailed job view with similar jobs recommendation
                </p>

                <div className="tech-stack "> <b>Tech Stack: </b>
                  <span className="mr-2">HTML</span>
                 <span className="mr-2">CSS</span>
                 <span className="mr-2">Bootstrap</span>
                  <span className="mr-2">Javascript</span>
                  <span className="mr-2">React.js</span>
                </div>

                <p className="challenge">
                  <b>Challenge:</b> Handling dynamic filtering with smooth UI.
                </p>

                <p className="solution">
                  <b>Solution:</b> Implemented optimized JS filtering and
                  mobile-first responsive design.
                </p>

                <div className="mt-3 d-flex justify-content-around">
                  <a href="https://job-application-portal-sage.vercel.app
Resources" className="btn btn-primary me-2 "><FaLink /> Live</a>
                  <a href="https://github.com/surajpakhale/Job_Application_portal" className="btn btn-outline-primary "><FaGithub /> GitHub</a>
                </div>
              </div>
            </div>
          </div>


           {/* ===== Project 2 ===== */}
          <div className="col-lg-6">
            <div className="project-card h-100">

              {/* Single Image */}
              <div className="project-image-wrapper">
                <img src={login1} alt="Login & Sign-Up System" />
              </div>
              <br></br>

              {/* Content */}
              <div className="project-content">
                <h5 className="project-title">Login & Sign-Up System</h5>

                <p className="project-desc">
                  Developed a modern and responsive authentication interface that allows users to securely register and log in. Implemented form validation, protected navigation flow, and clean UI for better user experience. Designed the authentication flow to be scalable and user-friendly with smooth state management. Ensured mobile-first responsiveness and cross-device compatibility.
                </p>

                <div className="tech-stack "> <b>Tech Stack: </b>
                  <span className="mr-2">HTML</span>
                 <span className="mr-2">CSS</span>
                 <span className="mr-2">Bootstrap</span>
                  <span className="mr-2">Javascript</span>
                  <span className="mr-2">React.js</span>
                </div>

                <p className="challenge">
                  <b>Challenge:</b> Managing form validation and seamless toggle between login and signup while maintaining smooth UI responsiveness.
                </p>

                <p className="solution">
                  <b>Solution:</b> Implemented optimized React state management and modular component structure with a mobile-first responsive design approach.
                </p>

                <div className="mt-3 d-flex justify-content-around">
                  <a href="https://login-sign-up-chi-seven.vercel.app/" className="btn btn-primary me-2 "><FaLink /> Live</a>
                  <a href="https://github.com/surajpakhale/Login_Sign_up" className="btn btn-outline-primary "><FaGithub /> GitHub</a>
                </div>
              </div>
            </div>
          </div>

           {/* ===== Project 3 ===== */}
          <div className="col-lg-6">
            <div className="project-card h-100">

              {/* Single Image */}
              <div className="project-image-wrapper">
                <img src={student1} alt="Student_placement_Quiz
" />
              </div>
              <br></br>

              {/* Content */}
              <div className="project-content">
                <h5 className="project-title">Student_placement_Quiz
</h5>

                <p className="project-desc">
               Developed an interactive and fully responsive quiz application to help students practice placement questions efficiently. Implemented dynamic question rendering, real-time score calculation, and smooth navigation using vanilla JavaScript. Designed a clean and user-friendly interface with Bootstrap to ensure consistent styling and cross-device compatibility. Focused on performance optimization and mobile-first responsiveness..
                </p>

                <div className="tech-stack "> <b>Tech Stack: </b>
                  <span className="mr-2">HTML</span>
                 <span className="mr-2">CSS</span>
                  <span className="mr-2">Bootstrap</span>
                  <span className="mr-2">Javascript</span>
                </div>

                <p className="challenge">
                  <b>Challenge:</b> Handling dynamic question flow and real-time score updates while maintaining smooth user experience.
                </p>

                <p className="solution">
                  <b>Solution:</b> Used optimized JavaScript logic with event-driven architecture and Bootstrap’s responsive grid system to ensure fast performance and mobile-friendly design.
                </p>

                <div className="mt-3 d-flex justify-content-around">
                  <a href="https://student-placement-quiz.vercel.app/" className="btn btn-primary me-2 "><FaLink /> Live</a>
                  <a href="https://github.com/surajpakhale/Student_placement_Quiz" className="btn btn-outline-primary "><FaGithub /> GitHub</a>
                </div>
              </div>
            </div>
          </div>

           {/* ===== Project 4 ===== */}
          <div className="col-lg-6">
            <div className="project-card h-100">

              {/* Single Image */}
              <div className="project-image-wrapper">
                <img src={mini1} alt="Mini Shop" />
              </div>
              <br></br>

              {/* Content */}
              <div className="project-content">
                <h5 className="project-title">Mini Shop</h5>

                <p className="project-desc">
                  Built a mini shopping cart using HTML, CSS,  JavaScript and React. The app fetches product data from an API, allows users to add items to the cart, manage quantity, remove products, and updates the total price dynamically using DOM manipulation and event handling.
                </p>

                <div className="tech-stack "> <b>Tech Stack: </b>
                  <span className="mr-2">HTML</span>
                 <span className="mr-2">CSS</span>
                  <span className="mr-2">Bootstrap</span>
                  <span className="mr-2">javascript</span>
                    <span className="mr-2">React</span>
                </div>

                <p className="challenge">
                  <b>Challenge:</b> Managing dynamic product listing and smooth navigation without page reloads.
                </p>

                <p className="solution">
                  <b>Solution:</b> Utilized React component-based architecture and efficient state management to render products dynamically and ensure fast, responsive UI.
                </p>

                <div className="mt-3 d-flex justify-content-around">
                  <a href="https://mini-shop-one-pearl.vercel.app/" className="btn btn-primary me-2 "><FaLink /> Live</a>
                  <a href="https://github.com/surajpakhale/Mini_shop" className="btn btn-outline-primary "><FaGithub /> GitHub</a>
                </div>
              </div>
            </div>
          </div>

           {/* ===== Project 5 ===== */}
          <div className="col-lg-6">
            <div className="project-card h-100">

              {/* Single Image */}
              <div className="project-image-wrapper">
                <img src={travel1} alt="Travel Blog" />
              </div>
              <br></br>

              {/* Content */}
              <div className="project-content">
                <h5 className="project-title">Travel Blog</h5>

                <p className="project-desc">
                  In which made a travel bolg website with the help of HTML , CSS and BOOTSTRAP and use a proper way to design a website i use a front page of home section to uses a secction video ans short short images align with css an bootsrap and lastly add footer button gallary page and alll pages we uses a carousel from bootrap adding images and search bar
                </p>

                <div className="tech-stack "> <b>Tech Stack: </b>
                  <span className="mr-2">HTML</span>
                 <span className="mr-2">CSS</span>
                  <span className="mr-2">Bootstrap</span>
                 
                </div>

                <p className="challenge">
                  <b>Challenge:</b> Maintaining responsive layout consistency across different screen sizes.
                </p>

                <p className="solution">
                  <b>Solution:</b> Used Bootstrap grid system and media queries to ensure proper alignment and mobile responsiveness.
                </p>

                <div className="mt-3 d-flex justify-content-around">
                  <a href="https://travelblog-fawn.vercel.app/" className="btn btn-primary me-2 "><FaLink /> Live</a>
                  <a href="https://github.com/surajpakhale/Travelblog" className="btn btn-outline-primary "><FaGithub /> GitHub</a>
                </div>
              </div>
            </div>
          </div>








        </div>
      </div>
    </section>
  );
};

export default Projects;