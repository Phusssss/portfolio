"use client";

import { PaperCollageData } from "../types";

interface SkillsSectionProps {
  data: PaperCollageData;
  description: string;
}

export function SkillsSection({ data, description }: SkillsSectionProps) {
  const d = data;

  return (
    <section id="skills" className="pc-skills-section">
      <div className="pc-skills-bg" />
      <div className="pc-skills-inner">
        <div className="pc-skills-left">
          <h1 className="pc-skills-title">personal<br/>skills</h1>
          <div className="pc-skills-avatar">
            {d.profile.avatar ? (
              <img src={d.profile.avatar} alt={d.profile.name} />
            ) : (
              <div className="pc-skills-avatar-placeholder">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>
            )}
          </div>
        </div>
        <div className="pc-skills-right">
          <div className="pc-skills-card">
            <div className="pc-skills-card-bg" />
            <div className="pc-skills-card-content">
              <h2 className="pc-skills-card-title">WHAT I BRING TO THE TABLE</h2>
              <p className="pc-skills-card-text">{description}</p>
              <div className="pc-chip-grid" style={{ marginTop: "1.1rem" }}>
                {d.skills.map((skill) => (
                  <span key={skill} className="pc-chip">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="pc-skills-doodle">
            <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="40" cy="40" r="36" fill="#f5e6c8" stroke="#5a4200" strokeWidth="2"/>
              <circle cx="28" cy="34" r="4" fill="#5a4200"/>
              <circle cx="52" cy="34" r="4" fill="#5a4200"/>
              <ellipse cx="40" cy="48" rx="12" ry="8" fill="#f5c2c2" stroke="#5a4200" strokeWidth="2"/>
              <circle cx="36" cy="47" r="2" fill="#5a4200"/>
              <circle cx="44" cy="47" r="2" fill="#5a4200"/>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
