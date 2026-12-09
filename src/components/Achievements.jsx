import SectionHeader from "./SectionHeader";
export default function Achievements({ achievements, loading }) {
  const hasAchievements =
    Array.isArray(achievements) && achievements.length > 0;
  return (
    <section id="achievements">
      <div className="container">
        <SectionHeader
          number={3}
          title="Chasing"
          fadedTitle="Perfection"
          label="TIMELINE"
        />
        <div id="achievements-list">
          {loading ? (
            <div className="timeline-skeleton">
              {[1, 2, 3].map((item) => (
                <div className="skeleton-row" key={item}>
                  <span />
                  <span />
                  <span />
                </div>
              ))}
            </div>
          ) : hasAchievements ? (
            achievements.map((achievement, index) => {
              const highlights = Array.isArray(
                achievement.highlights
              )
                ? achievement.highlights
                : [];
              return (
                <article
                  className="achievement hud-card"
                  key={`${achievement.year}-${achievement.event}-${index}`}
                >
                  <div className="achievement-year">
                    {achievement.year || "YYYY"}
                  </div>
                  <div>
                    <h3>
                      {achievement.rank || "Rank / Award"}
                    </h3>
                    <div className="achievement-event">
                      //{" "}
                      {achievement.event ||
                        "Event Name Placeholder"}
                    </div>
                    {highlights.length > 0 && (
                      <ul>
                        {highlights.map(
                          (highlight, highlightIndex) => (
                            <li key={highlightIndex}>
                              {highlight}
                            </li>
                          )
                        )}
                      </ul>
                    )}
                  </div>
                </article>
              );
            })
          ) : (
            <div className="empty-state">
              <strong>// NO_ACHIEVEMENTS</strong>
              Achievements will appear here.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}