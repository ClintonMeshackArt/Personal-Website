import React, { useEffect, useState } from "react";
import "../css/style.css";
import Projects from "./Projects.jsx";

const navItems = [
  ["home", "Home"],
  ["about", "About"],
  ["education", "Education"],
  ["experience", "Experience"],
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["contact", "Contact"],
];

function App() {
  const [theme, setTheme] = useState("light");
  const [activeSection, setActiveSection] = useState("home");
  const [navOpen, setNavOpen] = useState(false);
  const [greeting, setGreeting] = useState({ text: "", className: "" });

  useEffect(() => {
    const savedTheme = localStorage.getItem("portfolio-theme");
    const prefersDark =
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initialTheme =
      savedTheme === "dark" || savedTheme === "light"
        ? savedTheme
        : prefersDark
          ? "dark"
          : "light";

    setTheme(initialTheme);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("dark-mode", theme === "dark");
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    const hour = new Date().getHours();
    let nextGreeting;

    if (hour >= 5 && hour < 12) {
      nextGreeting = { text: "Good morning.", className: "morning" };
    } else if (hour >= 12 && hour < 18) {
      nextGreeting = { text: "Good afternoon.", className: "afternoon" };
    } else if (hour >= 18 && hour < 22) {
      nextGreeting = { text: "Good evening.", className: "evening" };
    } else {
      nextGreeting = { text: "Good night.", className: "night" };
    }

    setGreeting(nextGreeting);

    if (!("IntersectionObserver" in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        root: null,
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0,
      },
    );

    document.querySelectorAll("main section[id]").forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    setTheme((currentTheme) =>
      currentTheme === "dark" ? "light" : "dark",
    );
  };

  const closeNav = () => setNavOpen(false);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header>
        <nav className="navbar navbar-expand-lg sticky-top" aria-label="Primary navigation">
          <div className="container-fluid px-3 px-lg-4">
            <a className="navbar-brand" href="#home" aria-label="Go to home section">
              Clinton Meshack
            </a>

            <button
              className="navbar-toggler"
              type="button"
              aria-controls="navbarNav"
              aria-expanded={navOpen}
              aria-label="Toggle navigation"
              onClick={() => setNavOpen((open) => !open)}
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            <div
              className={`collapse navbar-collapse ${navOpen ? "show" : ""}`}
              id="navbarNav"
            >
              <ul className="navbar-nav ms-auto align-items-lg-center">
                {navItems.map(([id, label]) => (
                  <li className="nav-item" key={id}>
                    <a
                      className={`nav-link ${activeSection === id ? "active" : ""}`}
                      href={`#${id}`}
                      onClick={closeNav}
                    >
                      {label}
                    </a>
                  </li>
                ))}
                <li className="nav-item ms-lg-2 mt-2 mt-lg-0">
                  <button
                    className="theme-toggle"
                    id="theme-toggle"
                    type="button"
                    aria-pressed={theme === "dark"}
                    aria-label={
                      theme === "dark"
                        ? "Switch to light theme"
                        : "Switch to dark theme"
                    }
                    onClick={toggleTheme}
                  >
                    {theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode"}
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </header>

      <main id="main-content">
        <section id="home" className="hero" aria-labelledby="hero-title">
          <div className="hero-content">
            <div className="hero-copy">
              <div
                id="greeting"
                className={greeting.className}
                aria-live="polite"
              >
                {greeting.text}
              </div>

              <h1 id="hero-title">Welcome, I&apos;m Clinton Meshack.</h1>

              <p className="hero-subtitle">
                I create modern, responsive websites with thoughtful design and a
                strong focus on user experience.
              </p>

              <div className="hero-actions">
                <a href="#projects" className="btn btn-outline">View Projects</a>
                <a
                  href="./files/Clinton_Meshack_Resume.pdf"
                  className="btn btn-outline"
                  download
                >
                  Download Resume
                </a>
                <a href="#contact" className="btn btn-outline">Contact Me</a>
              </div>

              <div className="hero-stats" aria-label="Portfolio highlights">
                <div className="hero-stat">
                  <strong>3+</strong>
                  <span>Projects built</span>
                </div>
                <div className="hero-stat">
                  <strong>100%</strong>
                  <span>Responsive focus</span>
                </div>
                <div className="hero-stat">
                  <strong>5+</strong>
                  <span>Core technologies</span>
                </div>
              </div>
            </div>

            <div className="hero-card">
              <img
                id="myImg"
                src="https://tse2.mm.bing.net/th/id/OIP.qQkBQH7xkJs-088IYfrpbQHaFQ?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
                alt="Portrait of Clinton Meshack"
                width="420"
                height="525"
                fetchPriority="high"
              />
            </div>
          </div>
        </section>

        <div className="container">
          <section id="about" className="content-section" aria-labelledby="about-title">
            <h2 id="about-title">About Me</h2>
            <p className="summary">
              I am Clinton Meshack, a front-end developer who enjoys creating
              websites that are easy to use and look professional. I like turning
              simple ideas into useful web pages.
            </p>
            <a href="#/about" className="btn project-btn">
              More about me
            </a>
          </section>

          <section className="content-section" aria-labelledby="services-title">
            <h2 id="services-title">What I Do</h2>
            <div className="service-grid">
              <article className="service-card">
                <h3>Responsive Design</h3>
                <p>Websites that stay clear and comfortable on phones, tablets, and desktops.</p>
              </article>
              <article className="service-card">
                <h3>Clean UI</h3>
                <p>Simple layouts with thoughtful spacing, readable content, and modern styling.</p>
              </article>
              <article className="service-card">
                <h3>Practical Development</h3>
                <p>Focused front-end work that turns ideas into useful, polished experiences.</p>
              </article>
            </div>
          </section>

          <section id="education" className="content-section" aria-labelledby="education-title">
            <h2 id="education-title">Education</h2>
            <div className="education">
              <ul>
                <li><strong>SSLC</strong> — United Mission High School, Bangalore (2019–2020)</li>
                <li><strong>2nd PUC (CEBA)</strong> — United Mission Junior College, Bangalore (2021–2022)</li>
                <li><strong>Bachelor of Computer Applications (B.C.A.)</strong> — G.T.I.M.S.R College, Bangalore (2022–2025)</li>
              </ul>
            </div>
          </section>

          <section id="experience" className="content-section" aria-labelledby="experience-title">
            <h2 id="experience-title">Work Experience</h2>
            <div className="work">
              <h3>Intern — Full Stack Web Development Using Python</h3>
              <p className="experience-company">
                <strong>I GEEKS BRIDGING TECHNOLOGY, Bangalore | Feb 2025 – Mar 2025</strong>
              </p>
              <ul>
                <li>Learned the basics of full-stack development.</li>
                <li>Built small web applications and practice projects.</li>
                <li>Worked with HTML, CSS, and responsive design.</li>
                <li>Created portfolio web pages and simple calculator projects.</li>
              </ul>
            </div>
          </section>

          <section id="skills" className="content-section" aria-labelledby="skills-title">
            <h2 id="skills-title">Technical Skills</h2>
            <div className="skills-grid">
              <div className="skill-category">
                <h3>Frontend</h3>
                <ul>
                  <li>HTML</li>
                  <li>CSS</li>
                  <li>JavaScript</li>
                  <li>Responsive Design</li>
                  <li>Bootstrap</li>
                  <li>React</li>
                </ul>
              </div>
              <div className="skill-category">
                <h3>Backend</h3>
                <ul>
                  <li>Node.js</li>
                  <li>Express.js</li>
                  <li>Python</li>
                  <li>Flask</li>
                  <li>SQLite</li>
                </ul>
              </div>
              <div className="skill-category">
                <h3>Soft Skills</h3>
                <ul>
                  <li>Problem Solving</li>
                  <li>Communication</li>
                  <li>Time Management</li>
                  <li>Team Collaboration</li>
                  <li>Adaptability</li>
                </ul>
              </div>
            </div>
          </section>

          <Projects />

          <section id="contact" className="content-section" aria-labelledby="contact-title">
            <h2 id="contact-title">Get In Touch</h2>
            <div className="contact-content">
              <p className="contact-intro">
                I&apos;m always open to conversations about projects, internships, or
                new opportunities. Feel free to reach out anytime.
              </p>
              <div className="contact-details">
                <div className="contact-item">
                  <strong>Email</strong>
                  <a
                    href="mailto:meshackclinton802@gmail.com"
                    className="contact-link"
                    aria-label="Send email to Clinton Meshack"
                  >
                    meshackclinton802@gmail.com
                  </a>
                </div>
                <div className="contact-item">
                  <strong>Phone</strong>
                  <a
                    href="tel:+918431669793"
                    className="contact-link"
                    aria-label="Call Clinton Meshack"
                  >
                    +91 8431669793
                  </a>
                </div>
                <div className="contact-item">
                  <strong>Location</strong>
                  <address>Bangalore, Karnataka, India</address>
                </div>
                <div className="contact-item">
                  <strong>LinkedIn</strong>
                  <a
                    href="https://www.linkedin.com/in/clinton-meshack-k-4919553a8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-link"
                    aria-label="Open Clinton Meshack LinkedIn profile"
                  >
                    Clinton Meshack
                  </a>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer>
        <p>© <span id="year">{new Date().getFullYear()}</span> Clinton Meshack. All rights reserved.</p>
      </footer>
    </>
  );
}

export default App;
