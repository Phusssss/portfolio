"use client";

import { ITModernData, defaultData } from "./types";
import { PreviewProps } from "@/types";

const CARD_FILLS = [
  "#000000",
  "#111111",
  "#1a1a1a",
  "#0a0a0a",
  "#141414",
];

const ACCENT = "#000000";

export function Preview({ data }: PreviewProps) {
  const themeData: ITModernData = {
    profile: { ...defaultData.profile, ...(data?.profile || {}) },
    social: { ...defaultData.social, ...(data?.social || {}) },
    skills: data?.skills ?? defaultData.skills,
    experience: data?.experience ?? defaultData.experience,
    education: data?.education ?? defaultData.education,
    projects: data?.projects ?? defaultData.projects,
  };

  return (
    <div
      style={{
        background: "#ffffff",
        minHeight: "100vh",
        fontFamily: "'Space Grotesk', system-ui, sans-serif",
        color: "#000000",
        overflow: "hidden",
      }}
    >
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "5fr 6fr",
          minHeight: "100vh",
          padding: "6vh 6%",
          gap: "3rem",
          alignItems: "center",
          maxWidth: 1140,
          margin: "0 auto",
        }}
      >
        <div>
          <div
            style={{
              width: 180,
              height: 180,
              background: "#000000",
              color: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "4.5rem",
              fontWeight: 700,
              letterSpacing: -2,
              lineHeight: 1,
            }}
          >
            {themeData.profile.name.charAt(0)}
          </div>
        </div>
        <div>
          <div
            style={{
              fontSize: ".75rem",
              fontWeight: 600,
              letterSpacing: ".15em",
              textTransform: "uppercase" as const,
              color: "#999999",
              marginBottom: ".75rem",
            }}
          >
            {themeData.profile.title}
          </div>
          <h1
            style={{
              fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
              fontWeight: 700,
              lineHeight: 1,
              letterSpacing: "-.03em",
            }}
          >
            {themeData.profile.name}
          </h1>
          <div
            style={{
              width: 48,
              height: 1,
              background: "#000000",
              margin: "1.5rem 0",
            }}
          />
          <p
            style={{
              fontFamily: "'Inter', system-ui, sans-serif",
              fontSize: "1rem",
              lineHeight: 1.7,
              color: "#555555",
              maxWidth: 480,
            }}
          >
            {themeData.profile.bio}
          </p>
          <div
            style={{
              display: "flex",
              gap: "2rem",
              marginTop: "2rem",
              fontFamily: "'Inter', system-ui, sans-serif",
              fontSize: ".8125rem",
              color: "#888888",
            }}
          >
            <span>{themeData.profile.email}</span>
            <span>{themeData.profile.location}</span>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: "1.75rem" }}>
            {themeData.skills.slice(0, 8).map((s) => (
              <span
                key={s}
                style={{
                  fontFamily: "'Inter', system-ui, sans-serif",
                  fontSize: ".6875rem",
                  fontWeight: 500,
                  letterSpacing: ".04em",
                  padding: "5px 12px",
                  border: "1px solid #dddddd",
                  color: "#333333",
                }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section style={{ maxWidth: 1140, margin: "0 auto", padding: "0 6% 4rem" }}>
        <h2
          style={{
            fontSize: ".75rem",
            fontWeight: 600,
            letterSpacing: ".15em",
            textTransform: "uppercase" as const,
            color: "#999999",
            marginBottom: "2rem",
          }}
        >
          Selected Work
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: 16,
          }}
        >
          {themeData.projects.map((proj, i) => (
            <div
              key={i}
              style={{
                background: "#ffffff",
                border: "1px solid #e5e5e5",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: 140,
                  background: CARD_FILLS[i % CARD_FILLS.length],
                }}
              />
              <div style={{ padding: "20px 22px" }}>
                <div
                  style={{
                    fontSize: ".6875rem",
                    fontWeight: 600,
                    letterSpacing: ".08em",
                    color: "#999999",
                    marginBottom: 8,
                    fontFamily: "'Inter', system-ui, sans-serif",
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div style={{ fontSize: "1.1rem", fontWeight: 600, letterSpacing: "-.01em" }}>
                  {proj.name}
                </div>
                <div
                  style={{
                    fontFamily: "'Inter', system-ui, sans-serif",
                    fontSize: ".75rem",
                    color: "#888888",
                    marginTop: 6,
                  }}
                >
                  {proj.technologies?.slice(0, 3).join(" / ")}
                </div>
                <p
                  style={{
                    fontFamily: "'Inter', system-ui, sans-serif",
                    fontSize: ".8125rem",
                    lineHeight: 1.6,
                    color: "#555555",
                    marginTop: 10,
                  }}
                >
                  {proj.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ maxWidth: 1140, margin: "0 auto", padding: "0 6% 4rem" }}>
        <h2
          style={{
            fontSize: ".75rem",
            fontWeight: 600,
            letterSpacing: ".15em",
            textTransform: "uppercase" as const,
            color: "#999999",
            marginBottom: "2rem",
          }}
        >
          Experience
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {themeData.experience.map((exp, i) => (
            <div
              key={i}
              style={{
                borderTop: "1px solid #000000",
                padding: "1.5rem 0",
                display: "grid",
                gridTemplateColumns: "1fr 2fr",
                gap: "2rem",
              }}
            >
              <div>
                <div style={{ fontSize: ".8125rem", color: "#888888", fontFamily: "'Inter', system-ui, sans-serif" }}>
                  {exp.duration}
                </div>
              </div>
              <div>
                <h3 style={{ fontSize: "1.1rem", fontWeight: 600 }}>{exp.position}</h3>
                <div style={{ fontSize: ".8125rem", color: "#999999", marginTop: 4 }}>{exp.company}</div>
                <p style={{ fontFamily: "'Inter', system-ui, sans-serif", fontSize: ".875rem", lineHeight: 1.7, color: "#555555", marginTop: 12 }}>
                  {exp.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer
        style={{
          background: "#000000",
          color: "#ffffff",
          padding: "3rem 0",
        }}
      >
        <div
          style={{
            maxWidth: 1140,
            margin: "0 auto",
            padding: "0 6%",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              fontSize: ".8125rem",
              color: "#666666",
              fontFamily: "'Inter', system-ui, sans-serif",
            }}
          >
            &copy; {new Date().getFullYear()} {themeData.profile.name}
          </div>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            {themeData.social.github && (
              <a
                href={themeData.social.github}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontFamily: "'Inter', system-ui, sans-serif", fontSize: ".75rem", fontWeight: 500, letterSpacing: ".06em", textTransform: "uppercase" as const, color: "#888888", textDecoration: "none" }}
              >
                GitHub
              </a>
            )}
            {themeData.social.linkedin && (
              <a
                href={themeData.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontFamily: "'Inter', system-ui, sans-serif", fontSize: ".75rem", fontWeight: 500, letterSpacing: ".06em", textTransform: "uppercase" as const, color: "#888888", textDecoration: "none" }}
              >
                LinkedIn
              </a>
            )}
            {themeData.social.twitter && (
              <a
                href={themeData.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontFamily: "'Inter', system-ui, sans-serif", fontSize: ".75rem", fontWeight: 500, letterSpacing: ".06em", textTransform: "uppercase" as const, color: "#888888", textDecoration: "none" }}
              >
                Twitter
              </a>
            )}
            {themeData.social.website && (
              <a
                href={themeData.social.website}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontFamily: "'Inter', system-ui, sans-serif", fontSize: ".75rem", fontWeight: 500, letterSpacing: ".06em", textTransform: "uppercase" as const, color: "#888888", textDecoration: "none" }}
              >
                Website
              </a>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
