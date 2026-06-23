"use client";

import { PaperCollageData } from "../types";

interface TimelineSectionProps {
  data: PaperCollageData;
  label: string;
  title: string;
  description: string;
}

export function TimelineSection({ data, label, title, description }: TimelineSectionProps) {
  const d = data;
  const items = [
    ...d.research.map((item) => ({
      label: "Research",
      title: item.title,
      description: item.description,
      meta: item.date || "Ongoing",
    })),
    ...d.activities.map((item) => ({
      label: "Activity",
      title: item.title,
      description: item.description,
      meta: item.date || item.role || "Student life",
    })),
    ...d.experience.map((item) => ({
      label: "Experience",
      title: item.position,
      description: `${item.company} - ${item.description}`,
      meta: item.duration,
    })),
  ].slice(0, 3);

  return (
    <section id="timeline" className="pc-card-section">
      <div className="pc-section-label">{label}</div>
      <h2 className="pc-section-title">{title}</h2>
      <div className="pc-section-rule" />
      <p className="pc-text">{description}</p>
      <div className="pc-timeline" style={{ marginTop: "1.1rem" }}>
        {items.map((item, index) => (
          <article key={`${item.title}-${index}`} className="pc-note">
            <div className="pc-mini-label">{item.label}</div>
            <h3 className="pc-note-title">{item.title}</h3>
            <p className="pc-note-desc">{item.description}</p>
            <div className="pc-timeline-meta" style={{ marginTop: ".9rem", color: "rgba(39, 26, 18, .42)" }}>
              {item.meta}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
