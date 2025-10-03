import React from "react";
import "./App.css";

export default function App() {
  return (
    <div className="portfolio">

      {/* Header */}
      <header className="header">
  <div className="header-bg">
    <div className="profile-container">
      <img 
        src="/squareblur.photoeditor.effect.collagemaker.mirror_20246720434111.png" 
        alt="Profile" 
        className="profile-pic" 
      />
      <div className="profile-info">
        <h1 className="name">AZKA KHALID</h1>
        <p className="title">Frontend Developer</p>
        <div className="socials">
          <a href="https://www.linkedin.com/in/azka-khalid-26b67437a" target="_blank" className="social-link">LinkedIn</a>
          <a href="https://github.com/707979/" target="_blank" className="social-link">GitHub</a>
        </div>
      </div>
    </div>
  </div>
</header>



      {/* Main Content */}
      <main className="main">

        {/* About Me */}
        <section className="section about">
          <h2>About Me</h2>
          <p>
            I am a dedicated and detail-oriented Frontend Developer with expertise in building responsive and interactive web applications using React, JavaScript, HTML, and CSS. 
            Passionate about crafting seamless user experiences, I focus on writing clean, scalable, and maintainable code. 
            I continuously explore modern frontend technologies, frameworks, and design principles to deliver high-quality projects that combine functionality with aesthetic appeal. 
            Strong collaboration skills and a proactive approach allow me to adapt quickly to new challenges and contribute effectively in team environments..
          </p>
        </section>

        {/* Skills */}
        <section className="section skills-section">
          <h2>Skills</h2>
          <div className="skills">
            {["React", "JavaScript", "HTML", "CSS", "Node.js"].map(skill => (
              <span key={skill} className="skill">{skill}</span>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="section projects-section">
          <h2>Projects</h2>
          <div className="projects">

            <div className="project-card">
              <h3>MEMINGO</h3>
              <p>An AI-powered language learning app that makes vocabulary practice fun, interactive, and engaging.</p>
              <ul>
                <li>React</li>
                <li>Tailwind CSS</li>
                <li>Node.js + Express.js</li>
                <li>MongoDB</li>
                <li>AI & AR integration</li>
              </ul>
            </div>

            <div className="project-card">
              <h3>Urdu Grammar & Error Detection (NLP)</h3>
              <p>A project to detect and correct Urdu grammar errors using mT5 transformer model.</p>
              <ul>
                <li>Transformers</li>
                <li>mT5 model</li>
                <li>NLP & Deep Learning</li>
              </ul>
            </div>

            <div className="project-card">
              <h3>BMI Detection Using Facial Images</h3>
              <p>Detects height and weight from facial images to calculate BMI. Based on collected and annotated data with a custom algorithm.</p>
              <ul>
                <li>Data collection & annotation</li>
                <li>Algorithm design for BMI prediction</li>
              </ul>
            </div>

            <div className="project-card">
              <h3>Image Editor Android App</h3>
              <p>A feature-rich Android app allowing users to edit images with filters, cropping, and enhancements.</p>
              <ul>
                <li>Firebase</li>
                <li>Kotlin</li>
                <li>Image processing & filters</li>
              </ul>
            </div>

          </div>
        </section>

        {/* Contact */}
<section className="section contact-section">
  <h2>Contact</h2>
  <div className="contact-inline">
    <div className="contact-item">
      <h3>Email</h3>
      <a href="mailto:azkakhan426@gmail.com" className="contact-link">azkakhan426@gmail.com</a>
    </div>
    <div className="contact-item">
      <h3>Phone</h3>
      <a href="tel:03241071665" className="contact-link">0324-1071665</a>
    </div>
  </div>
</section>




      </main>
    </div>
  );
}
