import React from "react";

function MovieRanking() {
  return (
    <>
      <style>{`
        .movie-page {
          position: fixed;
          inset: 0;
          overflow: auto;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
          color: #eef5ff;
          background: linear-gradient(135deg, #0f1d3f 0%, #182a4e 55%, #0b1425 100%);
        }
        .movie-card {
          width: min(720px, 100%);
          padding: 2rem;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.16);
          border-radius: 24px;
          box-shadow: 0 30px 80px rgba(0, 0, 0, 0.35);
          backdrop-filter: blur(14px);
        }
        .movie-card h1 {
          margin: 0 0 0.35rem;
          font-size: clamp(2rem, 4vw, 2.6rem);
          letter-spacing: -0.04em;
        }
        .movie-card h2 {
          margin: 0;
          color: #b4ccff;
          font-weight: 400;
          line-height: 1.5;
        }
        .movie-card hr {
          height: 1px;
          margin: 1.75rem 0;
          background: rgba(255, 255, 255, 0.18);
          border: 0;
        }
        .movie-entry {
          margin-bottom: 1.5rem;
          padding: 1.1rem 1.25rem;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 18px;
        }
        .movie-entry h3 {
          margin: 0 0 0.45rem;
          font-size: 1.3rem;
        }
        .movie-entry p {
          margin: 0;
          color: #d8e3ff;
          line-height: 1.8;
        }
        .movie-back-link {
          color: #b4ccff;
        }
      `}</style>
      <main className="movie-page">
        <article className="movie-card">
          <h1>The Best Movies According to Meshack</h1>
          <h2>My top 3 movies of all time.</h2>
          <hr />
          <section className="movie-entry">
            <h3>Spirited Away</h3>
            <p>This is my favourite anime. I love the beautiful images.</p>
          </section>
          <section className="movie-entry">
            <h3>Ex Machina</h3>
            <p>Really cool sci-fi movie.</p>
          </section>
          <section className="movie-entry">
            <h3>Drive</h3>
            <p>Super beautiful film. Really artistic.</p>
          </section>
          <a className="movie-back-link" href="#/">
            Back to Portfolio
          </a>
        </article>
      </main>
    </>
  );
}

export default MovieRanking;
