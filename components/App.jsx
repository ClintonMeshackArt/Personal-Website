import React, { useEffect, useState } from "react";
import About from "./About.jsx";
import BirthdayInvite from "./BirthdayInvite.jsx";
import MovieRanking from "./MovieRanking.jsx";
import Portfolio from "./Portfolio.jsx";

function getRoute() {
  return window.location.hash.slice(2);
}

function App() {
  const [route, setRoute] = useState(getRoute);

  useEffect(() => {
    const handleHashChange = () => setRoute(getRoute());
    window.addEventListener("hashchange", handleHashChange);

    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  useEffect(() => {
    const titles = {
      about: "About Me | Clinton Meshack",
      "birthday-invite": "Birthday Invite | Clinton Meshack",
      "movie-ranking": "Movie Ranking | Clinton Meshack",
    };

    document.title = titles[route] || "Clinton Meshack | Front-End Developer";
  }, [route]);

  if (route === "about") {
    return <About />;
  }
  if (route === "birthday-invite") {
    return <BirthdayInvite />;
  }
  if (route === "movie-ranking") {
    return <MovieRanking />;
  }

  return <Portfolio />;
}

export default App;
