import { Events, Join, Team, Program } from "./Pages";
import { programs } from "./content";
import "@fontsource/inter/latin-700.css";
import { createRoot } from "react-dom/client";
import { useRef, useState, Fragment } from "react";
import Home from "./Home";
import { contacts, credits, logo } from "./content";
import "@fontsource/kantumruy-pro/latin-400.css";
import "@fontsource/kantumruy-pro/latin-500.css";
import "@fontsource/kantumruy-pro/latin-700.css";
import "@fontsource/inria-serif/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "./style.css";
function Brand() {
  return (
    <a href="/" aria-label="SPCI home">
      <img width="42" src={logo} alt="" />
    </a>
  );
}
function Header() {
  const [open, toggle] = useState(false),
    button = useRef<HTMLButtonElement>(null);
  return (
    <header
      aria-label="SPCI"
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          toggle(false);
          button.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) toggle(false);
      }}
    >
      <div>
        <Brand />
        <button
          ref={button}
          aria-expanded={open}
          aria-controls="nav"
          aria-label="Menu"
          onClick={() => toggle(!open)}
        >
          {open ? "×" : "☰"}
        </button>
        <nav id="nav" className={open ? "open" : ""}>
          <a href="/our-team">Our Team</a>
          <a className="pill" href="/joinus">
            Join Us
          </a>
        </nav>
      </div>
    </header>
  );
}
function Footer() {
  return (
    <footer aria-label="SPCI contacts">
      <div className="socials">
        <Brand />
        {[0, 2, 1, 3].map((i) => {
          const c = contacts[i];
          return (
            <a key={i} href={c.url}>
              <img width="24" src={c.img} alt={c.label} />
            </a>
          );
        })}
      </div>
      <div className="credits">
        Designed with <strong>&lt;3</strong> by{" "}
        {credits.map(([name, url], i) => (
          <Fragment key={name}>
            {i ? ", " : ""}
            <a href={url}>{name}</a>
          </Fragment>
        ))}
      </div>
    </footer>
  );
}
const routes = [
  { path: "", title: "Home", view: <Home /> },
  { path: "event", title: "Event", view: <Events /> },
  { path: "joinus", title: "Join Us", view: <Join /> },
  { path: "our-team", title: "Our Team", view: <Team /> },
  ...programs.map((p) => ({
    path: p.path,
    title: p.title,
    view: <Program program={p} />,
  })),
];
const route = routes.find(
  (r) => r.path === location.pathname.slice(1).replace(/\/$/, ""),
);
document.title =
  (route?.title ?? "Page not found") +
  " | Special Patient Care Initiative at UCLA";
createRoot(document.getElementById("root")!).render(
  <>
    <a className="skip" href="#main">
      Skip to content
    </a>
    <Header />
    <main aria-label={route?.title} id="main" tabIndex={-1}>
      {route?.view ?? <h1>Page not found</h1>}
    </main>
    <Footer />
  </>,
);
