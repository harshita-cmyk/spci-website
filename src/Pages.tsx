import {
  programs,
  calendar,
  calendarIcon,
  calendarLink,
  contacts,
  board,
  joinIntro,
  purpose,
  members,
} from "./content";
import { Application } from "./Home";
export function Events() {
  return (
    <div className="events">
      <h1>Event</h1>
      <div className="choices">
        {programs.map((p) => (
          <a key={p.path} href={"/" + p.path}>
            {p.title}
          </a>
        ))}
      </div>
      <h2>Event Calendar</h2>
      <a className="calendar-card" href={calendarLink}>
        <img src={calendarIcon} width="205" alt="" />
        Open SPCI in Google Calendar
      </a>
      <iframe src={calendar} title="SPCI event calendar" />
      <a href={calendar}>Open in Google Calendar</a>
    </div>
  );
}
export function Program({
  program: p,
}: {
  program: (typeof programs)[number];
}) {
  const [lead, body] = p.description.split(" connects ");
  return (
    <div className="program">
      <h1>{p.title}</h1>
      <p>
        <strong>{lead}</strong> connects {body}
      </p>
      <h2>{p.heading}</h2>
      <p>{p.notice}</p>
    </div>
  );
}
export function Join() {
  return (
    <div className="join">
      <div className="contacts">
        {contacts.map((c) => (
          <a key={c.url} href={c.url}>
            <img width="50" height="50" src={c.img} alt="" />
            {c.label}
          </a>
        ))}
      </div>
      <section>
        <h1>Board Applications</h1>
        <p>{board}</p>
        <Application />
      </section>
      <section className="phone-intro">
        <h2>Join Us</h2>
        <p>{joinIntro}</p>
        <Application />
      </section>
    </div>
  );
}
function Profile({ member: m }: { member: (typeof members)[number] }) {
  return (
    <article className="profile">
      <img src={m.img} alt="" />
      <h3>{m.name}</h3>
      <p>{m.role}</p>
      {m.url && (
        <a
          className="profile-link"
          href={m.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={m.name + " on LinkedIn"}
        >
          <svg
            aria-hidden="true"
            width="21"
            height="21"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M2 0h20a2 2 0 0 1 2 2v20a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2ZM5.5 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM3.8 9v11.5h3.4V9H3.8Zm5.7 0v11.5H13v-6.2c0-3.3 4.2-3.5 4.2 0v6.2h3.5v-7c0-5.5-5.5-5.9-7.8-3V9Z"
            />
          </svg>
        </a>
      )}
      <p>{m.details}</p>
    </article>
  );
}
export function Team() {
  return (
    <div className="team">
      <h1>Our Purpose</h1>
      <div className="purpose">
        {purpose.map(([title, description]) => (
          <section key={title}>
            <h2>{title}</h2>
            <p>{description}</p>
          </section>
        ))}
      </div>
      <h2>Board Members</h2>
      <div className="members">
        {members.map((m) => (
          <Profile key={m.name} member={m} />
        ))}
      </div>
    </div>
  );
}
