import React from "react";

const projects = [
  {
    title: "Birthday Invitation",
    technologies: "HTML, CSS",
    description: "A cheerful invitation page for a birthday celebration.",
    href: "#/birthday-invite",
    linkText: "View Project",
  },
  {
    title: "Movie Ranking",
    technologies: "HTML, CSS",
    description:
      "A simple movie ranking page with a clean layout and personal favorites.",
    href: "#/movie-ranking",
    linkText: "View Project",
  },
  {
    title: "EMI Calculator",
    technologies: "HTML, CSS, Python, Flask, SQLite",
    description: "A practical calculator app for loan and EMI calculations.",
    href: "https://github.com/ClintonM123/EMI-Strix",
    linkText: "View on GitHub",
    external: true,
  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="content-section"
      aria-labelledby="projects-title"
    >
      <h2 id="projects-title">Featured Projects</h2>
      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <h3>{project.title}</h3>
            <p className="tech-stack">{project.technologies}</p>
            <p>{project.description}</p>
            <a
              href={project.href}
              className="btn project-btn"
              target={project.external ? "_blank" : undefined}
              rel={project.external ? "noopener noreferrer" : undefined}
            >
              {project.linkText}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
