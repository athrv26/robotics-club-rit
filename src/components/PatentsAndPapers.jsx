import { useState } from "react";
import SectionHeader from "./SectionHeader";

function isUsableLink(url) {
  return (
    typeof url === "string" &&
    url.trim() !== "" &&
    url.trim() !== "#"
  );
}

function normalizeCategory(category) {
  if (typeof category !== "string") {
    return "Research Paper";
  }
  return category.toLowerCase().includes("patent")
    ? "Patent"
    : "Research Paper";
}

export default function PatentsAndPapers({ publications, loading }) {
  const [filter, setFilter] = useState("ALL");
  const items = Array.isArray(publications) ? publications : [];
  const hasItems = items.length > 0;

  const patentCount = items.filter(
    (item) => normalizeCategory(item.category) === "Patent"
  ).length;
  const paperCount = items.length - patentCount;

  const filteredItems = items.filter((item) => {
    if (filter === "ALL") {
      return true;
    }
    return normalizeCategory(item.category) === filter;
  });

  const filterTabs = [
    { key: "ALL", label: "ALL", count: items.length },
    { key: "Patent", label: "PATENTS", count: patentCount },
    { key: "Research Paper", label: "PAPERS", count: paperCount }
  ];

  return (
    <section id="patents">
      <div className="container">
        <SectionHeader
          number={4}
          title="Patents &"
          fadedTitle="Papers"
          label="INTELLECTUAL PROPERTY & RESEARCH"
        />

        {loading ? (
          <div className="publications-grid">
            {[1, 2, 3, 4].map((item) => (
              <div className="publication-skeleton" key={item}>
                <span />
                <span />
                <span />
              </div>
            ))}
          </div>
        ) : hasItems ? (
          <div className="publications-reveal hud-card">
            <div
              className="publications-toolbar"
              role="tablist"
              aria-label="Filter patents and research papers"
            >
              {filterTabs.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={filter === tab.key}
                  className={`publication-filter-btn ${
                    filter === tab.key ? "active" : ""
                  }`}
                  onClick={() => setFilter(tab.key)}
                >
                  {tab.label}{" "}
                  <span>{String(tab.count).padStart(2, "0")}</span>
                </button>
              ))}
            </div>

            {filteredItems.length > 0 ? (
              <div className="publications-grid" id="publications-grid">
                {filteredItems.map((item, index) => {
                  const category = normalizeCategory(item.category);
                  const isPatent = category === "Patent";

                  return (
                    <article
                      className={`publication-card ${
                        isPatent ? "publication-card-patent" : ""
                      }`}
                      key={item.id || `${item.title}-${index}`}
                    >
                      <div className="publication-top">
                        <div className="publication-badges">
                          <span className="publication-type">
                            {isPatent ? "PATENT" : "RESEARCH_PAPER"}
                          </span>
                          {item.status && (
                            <span className="publication-status">
                              {item.status}
                            </span>
                          )}
                        </div>
                        <span className="publication-year">
                          {item.year || "YYYY"}
                        </span>
                      </div>

                      <h3>{item.title || "Publication Title"}</h3>

                      <div className="publication-meta">
                        {item.referenceNumber && (
                          <span>{item.referenceNumber}</span>
                        )}
                        {item.venue && <span>{item.venue}</span>}
                        {item.authors && <span>BY // {item.authors}</span>}
                      </div>

                      {item.summary && <p>{item.summary}</p>}

                      {isUsableLink(item.url) && (
                        <div className="publication-actions">
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            VIEW_DOCUMENT <span>↗</span>
                          </a>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="empty-state">
                <strong>// NO_MATCHING_RECORDS</strong>
                No entries in this category yet.
              </div>
            )}
          </div>
        ) : (
          <div className="empty-state">
            <strong>// NO_PATENTS_OR_PAPERS</strong>
            Patents and research papers will appear here.
          </div>
        )}
      </div>
    </section>
  );
}
