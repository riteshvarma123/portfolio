import React from "react";
import "./Navbar.css";

function Navbar() {
  return (
    <>
      <nav className="navbar">
        <h1 className="logo">Portfolio</h1>

        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      <section id="home" className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Hello, I'm{" "}
            <span>Ritesh Varma</span>
          </h1>

          <h2>Java Full Stack developer</h2>

          <p>
            In Java,
            React JS, HTML, CSS and JavaScript.
          </p>

          <div className="buttons">
            <button>Hire Me</button>
            <button>Download CV</button>
          </div>
        </div>
        <div className="hero-image">
          <img
            src="src/assets/ret.jpg"
            alt="profile"
          />
        </div>

      </section>

      <section id="about" className="section">
        <h1>About Me</h1>

        <p>
          I am a Java Full Stack Developer in HTML,CSS,Bootstrap,JavaScript
          React JS, SQL,Spring Boot 
        </p>
      </section>

      <section id="skills" className="section">
        <h1>Skills</h1>

        <div className="skills-grid">
          <div className="card">HTML</div>
          <div className="card">CSS</div>
          <div className="card">Boot Strap</div>
          <div className="card">Java</div>
          <div className="card">Spring Boot</div>
          <div className="card">React JS</div>
          <div className="card">JavaScript</div>
          <div className="card">SQL</div>
        </div>
      </section>

      <section id="projects" className="section">
        <h1>Projects</h1>

        <div className="project-grid">
          <div className="project-card">
            <h3>Berry Bliss</h3>
            <p>Html+css+Bootstrap+javascript.</p>
          </div>
          <div className="project-card">
            <h3>Portfolio Website</h3>
            <p>Responsive portfolio built using React.</p>
          </div>
          <div className="project-card">
            <h3>E-Commerce Website</h3>
            <p>React + Spring Boot Project.</p>
          </div>

        </div>
      </section>

      <section id="contact" className="section">
        <h1>Contact Me</h1>

        <form className="contact-form">
          <input type="text" placeholder="Enter Name" />
          <input type="email" placeholder="Enter Email" />
          <textarea rows="5" placeholder="Enter Message"></textarea>

          <button type="submit">Send Message</button>
        </form>
      </section>

      <footer>
        © 2026 Ritesh Varma | All Rights Reserved
      </footer>
    </>
  );
}

export default Navbar;
