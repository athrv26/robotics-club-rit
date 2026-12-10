import SectionHeader from "./SectionHeader";
export default function Events({ events, loading }) {
  const hasEvents =
    Array.isArray(events) && events.length > 0;
  function isUsableLink(url) {
    return (
      typeof url === "string" &&
      url.trim() !== "" &&
      url !== "#"
    );
  }
  return (
    <section id="events">
      <div className="container">
        <SectionHeader
          number={6}
          title="Upcoming"
          fadedTitle="Events"
          label="REGISTER NOW"
        />
        <div id="events-list">
          {loading ? (
            <div className="event-skeleton">
              {[1, 2, 3].map((item) => (
                <div className="card-skeleton" key={item}>
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
              ))}
            </div>
          ) : hasEvents ? (
            events.map((event, index) => (
              <article
                className="event-card hud-card"
                key={`${event.title}-${event.date}-${index}`}
              >
                <div className="event-date">
                  {event.date || "DD / MM / YYYY"}
                </div>
                <h3>{event.title || "Event Title"}</h3>
                <p>
                  {event.description ||
                    "Event details will appear here."}
                </p>
                <div className="event-venue">
                  VENUE // {event.venue || "ROBOTICS LAB, MECHATRONICS DEPT."}
                </div>
                {isUsableLink(event.registerUrl) ? (
                  <a
                    href={event.registerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    REGISTER <span>→</span>
                  </a>
                ) : (
                  <div className="registration-disabled">
                    REGISTRATION SOON
                  </div>
                )}
              </article>
            ))
          ) : (
            <div className="empty-state">
              <strong>// NO_EVENTS</strong>
              Upcoming events will appear here.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}