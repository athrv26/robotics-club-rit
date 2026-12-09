import SectionHeader from "./SectionHeader";
function SponsorItem({ sponsor, duplicate = false }) {
  return (
    <div
      className="sponsor-item"
      aria-hidden={duplicate || undefined}
    >
      {sponsor.logo ? (
        <img
          src={sponsor.logo}
          alt={duplicate ? "" : sponsor.name}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.style.display = "none";
            const label =
              event.currentTarget.nextElementSibling;
            if (label) {
              label.hidden = false;
            }
          }}
        />
      ) : null}
      <span hidden={Boolean(sponsor.logo)}>
        {sponsor.name || "SPONSOR"}
      </span>
    </div>
  );
}
export default function Sponsors({ sponsors }) {
  const hasSponsors =
    Array.isArray(sponsors) && sponsors.length > 0;
  return (
    <section id="sponsors" className="compact-section">
      <div className="container">
        <SectionHeader
          number={1}
          title="Trusted"
          fadedTitle="Partners"
          label="POWERING OUR AMBITION"
        />
      </div>
      {hasSponsors ? (
        <div className="sponsor-marquee">
          <div className="sponsor-track" id="sponsors-track">
            {sponsors.map((sponsor, index) => (
              <SponsorItem
                key={`original-${sponsor.name}-${index}`}
                sponsor={sponsor}
              />
            ))}
            {sponsors.map((sponsor, index) => (
              <SponsorItem
                key={`duplicate-${sponsor.name}-${index}`}
                sponsor={sponsor}
                duplicate
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="container">
          <div className="empty-state">
            <strong>// NO_SPONSORS</strong>
            Sponsor logos will appear here.
          </div>
        </div>
      )}
    </section>
  );
}