import React from "react";

function BirthdayInvite() {
  return (
    <>
      <style>{`
        .birthday-page {
          position: fixed;
          inset: 0;
          overflow: auto;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
          color: #2c1a40;
          background: radial-gradient(circle at top, #ffe6f2 0%, #ffd6e7 35%, #f5d2ff 100%);
        }
        .birthday-invite {
          width: min(720px, 100%);
          padding: 2rem;
          background: #fff6ff;
          border: 1px solid rgba(204, 153, 255, 0.32);
          border-radius: 28px;
          box-shadow: 0 20px 40px rgba(142, 77, 163, 0.16);
        }
        .birthday-invite h1 {
          margin: 0 0 0.35rem;
          color: #4b1f64;
          font-size: clamp(2.2rem, 4vw, 3rem);
          letter-spacing: -0.04em;
        }
        .birthday-invite h2 {
          margin: 0 0 1.5rem;
          color: #7f4e9c;
          font-weight: 500;
        }
        .birthday-invite img {
          width: 100%;
          max-height: 360px;
          margin: 0 0 1.75rem;
          border: 1px solid rgba(160, 100, 200, 0.22);
          border-radius: 20px;
          object-fit: cover;
        }
        .birthday-invite h3 {
          margin: 1.5rem 0 0.75rem;
          font-size: 1.2rem;
        }
        .birthday-invite ul {
          margin: 0;
          padding-left: 1.4rem;
          color: #47265d;
          line-height: 1.8;
        }
        .birthday-invite li {
          margin-bottom: 0.65rem;
        }
        .birthday-map-link {
          display: inline-block;
          margin-top: 1.5rem;
          padding: 0.9rem 1.3rem;
          color: #fff;
          background: linear-gradient(135deg, #a652d7, #ff83de);
          border-radius: 999px;
          text-align: center;
          text-decoration: none;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .birthday-map-link:hover {
          transform: translateY(-2px);
          box-shadow: 0 16px 30px rgba(166, 72, 205, 0.2);
        }
        .birthday-back-link {
          display: block;
          margin-top: 1rem;
          color: #4b1f64;
        }
      `}</style>
      <main className="birthday-page">
        <article className="birthday-invite">
          <h1>It&apos;s My Birthday!</h1>
          <h2>On the 12th May</h2>
          <img
            src="https://raw.githubusercontent.com/appbrewery/webdev/main/birthday-cake3.4.jpeg"
            alt="Purple birthday cake with candles"
          />
          <h3>What to bring:</h3>
          <ul>
            <li>Balloons (I love balloons)</li>
            <li>Cake (I&apos;m really good at eating)</li>
            <li>An appetite (There will be lots of food)</li>
          </ul>
          <h3>This is where you need to go:</h3>
          <a
            className="birthday-map-link"
            href="https://www.google.com/maps/place/43%C2%B000'25.1%22N+40%C2%B059'21.5%22E/@43.00697,40.9893,17978m/data=!3m1!1e3!4m4!3m3!8m2!3d43.00697!4d40.9893?entry=ttu&g_ep=EgoyMDI1MTIwOS4wIKXMDSoASAFQAw%3D%3D"
          >
            Open Google map
          </a>
          <a className="birthday-back-link" href="#/">
            Back to Portfolio
          </a>
        </article>
      </main>
    </>
  );
}

export default BirthdayInvite;
