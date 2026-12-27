"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const yearElement = document.getElementById("year");
  const greetingElement = document.getElementById("greeting");
  const themeToggle = document.getElementById("theme-toggle");
  const navbar = document.getElementById("navbarNav");

  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');

  const sections = document.querySelectorAll("main section[id]");

  /* ================================
     Current Year
  ================================= */

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  /* ================================
     Time-Based Greeting
  ================================= */

  function setGreeting() {
    if (!greetingElement) {
      return;
    }

    const hour = new Date().getHours();

    greetingElement.className = "";

    if (hour >= 5 && hour < 12) {
      greetingElement.textContent = "Good morning .";
      greetingElement.classList.add("morning");
    } else if (hour >= 12 && hour < 18) {
      greetingElement.textContent = "Good afternoon .";
      greetingElement.classList.add("afternoon");
    } else if (hour >= 18 && hour < 22) {
      greetingElement.textContent = "Good evening .";
      greetingElement.classList.add("evening");
    } else {
      greetingElement.textContent = "Good night .";
      greetingElement.classList.add("night");
    }
  }

  setGreeting();

  /* ================================
     Theme
  ================================= */

  function getInitialTheme() {
    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme === "dark" || savedTheme === "light") {
      return savedTheme;
    }

    return window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function applyTheme(theme) {
    const isDark = theme === "dark";

    document.body.classList.toggle("dark-mode", isDark);

    if (!themeToggle) {
      return;
    }

    themeToggle.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";

    themeToggle.setAttribute("aria-pressed", String(isDark));

    themeToggle.setAttribute(
      "aria-label",
      isDark ? "Switch to light theme" : "Switch to dark theme",
    );
  }

  const initialTheme = getInitialTheme();

  applyTheme(initialTheme);

  if (!localStorage.getItem("portfolio-theme")) {
    localStorage.setItem("portfolio-theme", initialTheme);
  }

  themeToggle?.addEventListener("click", () => {
    const nextTheme = document.body.classList.contains("dark-mode")
      ? "light"
      : "dark";

    applyTheme(nextTheme);
    localStorage.setItem("portfolio-theme", nextTheme);
  });

  /* ================================
     Mobile Navbar
  ================================= */

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (
        navbar &&
        navbar.classList.contains("show") &&
        typeof bootstrap !== "undefined"
      ) {
        const collapse = bootstrap.Collapse.getInstance(navbar);

        collapse?.hide();
      }
    });
  });

  /* ================================
     Active Navigation on Scroll
  ================================= */

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          const currentId = entry.target.id;

          navLinks.forEach((link) => {
            const isActive = link.getAttribute("href") === `#${currentId}`;

            link.classList.toggle("active", isActive);
          });
        });
      },
      {
        root: null,
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0,
      },
    );

    sections.forEach((section) => {
      observer.observe(section);
    });
  }
});
