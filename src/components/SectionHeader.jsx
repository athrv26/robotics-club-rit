export default function SectionHeader({ number, title, fadedTitle, label }) {
  return (
    <div className="section-header hud-header">
      <div>
        <div className="kicker">
          // SECTION_{String(number).padStart(2, "0")}
        </div>
        <h2 className="section-title">
          {title} <span>{fadedTitle}</span>
        </h2>
      </div>
      <div className="section-label">[ {label} ]</div>
    </div>
  );
}