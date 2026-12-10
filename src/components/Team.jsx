import SectionHeader from "./SectionHeader";
function isUsableLink(url) {
  return (
    typeof url === "string" &&
    url.trim() !== "" &&
    url.trim() !== "#"
  );
}
export default function Team({ team, loading }) {
  const hasMembers =
    Array.isArray(team) && team.length > 0;
  return (
    <section id="team">
      <div className="container">
        <SectionHeader
          number={7}
          title="The"
          fadedTitle="Crew"
          label="CORE TEAM"
        />
        <div className="team-grid" id="team-grid">
          {loading ? (
            [1, 2, 3, 4].map((item) => (
              <div
                className="member-skeleton"
                key={item}
              >
                <div />
                <span />
                <span />
              </div>
            ))
          ) : hasMembers ? (
            team.map((member, index) => (
              <article
                className="member-card hud-card"
                key={`${member.name}-${member.role}-${index}`}
              >
                <div className="member-photo">
                  {member.photo ? (
                    <img
                      src={member.photo}
                      alt={member.name || "Team member"}
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.style.display =
                          "none";
                      }}
                    />
                  ) : null}
                  <span>PHOTO_3:4</span>
                </div>
                <div className="member-details">
                  <strong>
                    {member.name || "Member Name"}
                  </strong>
                  <em>
                    {member.role || "Team Member"}
                  </em>
                </div>
                {member.phone && (
                  <a
                    className="member-phone"
                    href={`tel:${member.phone.replace(
                      /[^\d+]/g,
                      ""
                    )}`}
                  >
                    {member.phone}
                  </a>
                )}
                {isUsableLink(member.linkedin) && (
                  <a
                    className="member-linkedin"
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LINKEDIN <span>↗</span>
                  </a>
                )}
              </article>
            ))
          ) : (
            <div className="empty-state">
              <strong>// NO_TEAM_DATA</strong>
              Team members will appear here.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}