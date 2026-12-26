import { useState } from "react";
import { home as h, partners, logo, application } from "./content";
export function Application() {
  return (
    <a className="pill" href={application.url}>
      {application.label}
    </a>
  );
}
function Partners() {
  const [paused, setPaused] = useState(false);
  return (
    <section className="partners">
      <h2>Organizations We Work With</h2>
      <div className="window">
        <div className={paused ? "track paused" : "track"}>
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1}>
              {partners.map(({ img, name }) => (
                <li key={name}>
                  <img src={img} alt={name} />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <button onClick={() => setPaused(!paused)}>
        {paused ? "Resume" : "Pause"} logo animation
      </button>
    </section>
  );
}
export default function Home() {
  return (
    <>
      <section className="hero">
        <img width="252" src={logo} alt="" />
        <h1>{h.title}</h1>
        <p>{h.subtitle}</p>
      </section>
      <section className="about">
        <div>
          <h2>About SPCI</h2>
          <p>{h.about}</p>
        </div>
        <img
          src={h.photo}
          alt="SPCI members gathered for a group photo in a courtyard"
        />
      </section>
      <section className="who">
        <h2>Who We Are Open To</h2>
        <p>
          {h.who}
          <br />
          {h.paths}
          <br />
          <small>{h.all}</small>
        </p>
      </section>
      <section>
        <h2>What We Do</h2>
        <p className="work">{h.work}</p>
        <div className="activities">
          <a href="/">
            General
            <br /> Meetings
          </a>
          <a href="/event">Programs</a>
          <a href="/">
            Community
            <br /> Events
          </a>
        </div>
      </section>
      <Partners />
      <section className="invite">
        <h2>Join Us</h2>
        <p>{h.invite}</p>
        <Application />
      </section>
    </>
  );
}
