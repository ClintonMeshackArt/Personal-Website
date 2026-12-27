import React from "react";

function About() {
  return (
    <main className="container">
      <section className="content-section">
        <h1>About Me</h1>
        <p className="summary">
          I am Clinton Meshack, a front-end developer who enjoys creating
          simple, clear, and responsive websites. I like using HTML, CSS, and
          JavaScript to turn ideas into meaningful digital experiences.
        </p>
        <p>
          My goal is to build websites that are easy to use and look
          professional on both desktop and mobile devices.
        </p>
        <div
          className="hero-actions"
          style={{ justifyContent: "flex-start", marginTop: 24 }}
        >
          <a href="#/" className="btn">Back to Portfolio</a>
          <a
            href="./files/Clinton_Meshack_Resume.pdf"
            className="btn btn-outline"
            download
          >
            Download Resume
          </a>
        </div>
      </section>
    </main>
  );
}

export default About;
