import { useState } from "react";
import "./App.css";

function App() {
  const [theme, setTheme] = useState("dark");

  return (
    <div className={`app ${theme}`}>
      {/* TOP LEFT LINKS */}
      <header className="hero">
  <div className="top-links">
    <a
      href="https://linkedin.com/in/greesma-reddy-bora-11a042259"
      target="_blank"
      rel="noreferrer"
    >
      <img src="/icons/linkedin.png" alt="LinkedIn" />
    </a>

    <a href="mailto:greesma.bora@gmail.com">
      <img src="/icons/gmail.png" alt="Gmail" />
    </a>

    <a
      href="https://leetcode.com/Greesma_225B1"
      target="_blank"
      rel="noreferrer"
    >
      <img src="/icons/leetcode.jpeg" alt="LeetCode" />
    </a>

    <a
      href="https://www.codechef.com/users/greesma2606"
      target="_blank"
      rel="noreferrer"
    >
      <img src="/icons/codechef.png" alt="CodeChef" />
    </a>
  </div>

  {/* rest of hero content */}



      {/* THEME TOGGLE */}
      <button
        className="theme-toggle"
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      >
        {theme === "dark" ? "☀️" : "🌙"}
      </button>

      {/* HERO */}
      <header className="hero">
        <h1>Bora Greesma Reddy</h1>
        <h3>Computer Science Engineering Undergraduate</h3>
        <p>Cloud Computing • Machine Learning • Data Analytics</p>

        <a href="/resume.pdf" download className="resume-btn">
          Download Resume
        </a>
      </header>
      </header>


      {/* ABOUT */}
      <section className="section">
        <h2>About Me</h2>
        <p className="about-text">
          I am a Computer Science Engineering undergraduate with a strong interest
          in cloud computing, machine learning, and data analytics. I enjoy working
          on real-world problems and building practical solutions that combine
          technology with business impact. Alongside academics, I actively take
          leadership roles and participate in hackathons to enhance my problem-
          solving and collaboration skills.
        </p>
      </section>

      {/* EDUCATION */}
      <section className="section">
        <h2>Education</h2>

        <div className="edu-card">
          <h4>B.Tech – Computer Science Engineering</h4>
          <p>BVRIT Hyderabad College of Engineering for Women</p>
          <span>CGPA: 8.394 | Expected 2026</span>
        </div>

        <div className="edu-card">
          <h4>Intermediate</h4>
          <p>Sri Chaitanya Junior College</p>
          <span>97.9% | 2020 – 2022</span>
        </div>
      </section>

      {/* SKILLS */}
      <section className="section">
        <h2>Skills</h2>
        <div className="skills">
          {[
            "Java", "Python", "C / C++", "JavaScript", "SQL",
            "AWS", "Machine Learning", "PyTorch",
            "TensorFlow (Basics)", "Data Analytics",
            "Power BI", "Tableau", "Git & GitHub",
            "DBMS", "Computer Networks", "Operating Systems"
          ].map(skill => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section">
        <h2>Projects</h2>
        <div className="projects">
          <div className="card">
            <h4>Cloud-Based Cybersecurity Threat Detection</h4>
            <p>AWS-based system to detect and mitigate threats.</p>
            <a href="#" className="project-link">GitHub ↗</a>
          </div>

          <div className="card">
            <h4>Credit Card Fraud Detection</h4>
            <p>Machine learning models for fraud detection.</p>
            <a href="#" className="project-link">GitHub ↗</a>
          </div>

          <div className="card">
            <h4>AWS Flight Delay Tracker</h4>
            <p>Tracks delays and suggests optimal flights.</p>
            <a href="#" className="project-link">GitHub ↗</a>
          </div>

          <div className="card">
            <h4>Walmart Sales Data Analysis</h4>
            <p>Power BI dashboards using key KPIs.</p>
            <a href="#" className="project-link">Dashboard ↗</a>
          </div>

          <div className="card">
            <h4>Global Supermarket Visualization</h4>
            <p>Interactive dashboards for retail insights.</p>
            <a href="#" className="project-link">GitHub ↗</a>
          </div>
        </div>
      </section>

      {/* HACKATHON */}
      <section className="section">
        <h2>Hackathon</h2>
        <div className="edu-card">
          <h4>IndiaAI Hackathon</h4>
          <p>
            Worked on text classification using ML algorithms and LSTM models.
            Performed data cleaning, preprocessing, and model optimization.
          </p>
          <a
            href="https://github.com/Greesma-225B1/IndiaAIHackathon"
            className="project-link"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section className="section">
        <h2>Certifications & Achievements</h2>
        <ul className="cert-list">
          <li>NASSCOM Certification in AI/ML & Data Science</li>
          <li>Google Generative AI Certification</li>
          <li>Deloitte Virtual Internship – Data Analytics</li>
          <li>Rank 8692 in EAMCET 2022 (among 2,00,000+ students)</li>
        </ul>
      </section>

      {/* CAMPUS ROLE */}
      <section className="section">
        <h2>Campus Role</h2>
        <div className="edu-card">
          <h4>Class Representative</h4>
          <p>BVRIT Hyderabad College of Engineering for Women</p>
          <span>2024 – Present</span>
        </div>
      </section>


<section className="section">
  <h2>Contact</h2>

  <div className="contact-card">
    <p><strong>Email:</strong> greesma.bora@gmail.com</p>

    
    <p><strong>Contact:</strong>+91 91821 37080</p>

    <p>
      <strong>LinkedIn:</strong>{" "}
      <a
        href="https://linkedin.com/in/greesma-reddy-bora-11a042259"
        target="_blank"
        rel="noreferrer"
      >
        linkedin.com/in/greesma-reddy-bora-11a042259
      </a>
    </p>
    <p>
      <strong>GitHub:</strong>{" "}
      <a
        href="https://github.com/Greesma-225B1"
        target="_blank"
        rel="noreferrer"
      >
        github.com/Greesma-225B1
      </a>
    </p>
    <p>
      <strong>LeetCode:</strong>{" "}
      <a
        href="https://leetcode.com/Greesma_225B1"
        target="_blank"
        rel="noreferrer"
      >
        leetcode.com/Greesma_225B1
      </a>
    </p>
    <p>
      <strong>CodeChef:</strong>{" "}
      <a
        href="https://www.codechef.com/users/greesma2606"
        target="_blank"
        rel="noreferrer"
      >
        codechef.com/users/your_codechef_username
      </a>
    </p>
  </div>
</section>

      {/* FOOTER */}
      <footer className="footer">
        © 2025 Bora Greesma Reddy
      </footer>
    </div>
  );
}

export default App;
