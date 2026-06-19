"use client";

import { AutomotiveTechData, defaultData } from "./types";
import { PreviewProps } from "@/types";

export function Preview({ data }: PreviewProps) {
  const d: AutomotiveTechData = {
    profile: { ...defaultData.profile, ...(data?.profile || {}) },
    skills: data?.skills ?? defaultData.skills,
    certifications: data?.certifications ?? defaultData.certifications,
    projects: data?.projects ?? defaultData.projects,
    experience: data?.experience ?? defaultData.experience,
    education: data?.education ?? defaultData.education,
    social: { ...defaultData.social, ...(data?.social || {}) },
  };

  return (
    <div
      style={{
        fontFamily: "'Inter', -apple-system, sans-serif",
        background: "#111113",
        color: "#e4e4e7",
        padding: "1.5rem",
        minHeight: "100vh",
      }}
    >
      <div
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          background: "#18181b",
          border: "1px solid #27272a",
          padding: "1.5rem",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            marginBottom: "1.5rem",
          }}
        >
          <div
            style={{
              width: "64px",
              height: "64px",
              background: "#27272a",
              border: "1px solid #3f3f46",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "1.5rem",
              fontWeight: 500,
              color: "#fafafa",
            }}
          >
            {d.profile.name.charAt(0)}
          </div>
          <div>
            <h1
              style={{
                fontSize: "1.25rem",
                fontWeight: 700,
                color: "#fafafa",
                margin: 0,
              }}
            >
              {d.profile.name}
            </h1>
            <p style={{ fontSize: "0.8125rem", color: "#71717a", margin: "0.25rem 0 0" }}>
              {d.profile.title}
            </p>
          </div>
        </div>

        <p style={{ fontSize: "0.8125rem", lineHeight: 1.6, color: "#a1a1aa", marginBottom: "1.25rem" }}>
          {d.profile.bio}
        </p>

        <div style={{ marginBottom: "1.25rem" }}>
          <h3
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.625rem",
              fontWeight: 500,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#dc2626",
              marginBottom: "0.5rem",
            }}
          >
            Skills
          </h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.375rem" }}>
            {d.skills.slice(0, 6).map((skill, i) => (
              <span
                key={i}
                style={{
                  padding: "0.25rem 0.5rem",
                  background: "#27272a",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.625rem",
                  color: "#a1a1aa",
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h3
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.625rem",
              fontWeight: 500,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#dc2626",
              marginBottom: "0.5rem",
            }}
          >
            Featured Project
          </h3>
          {d.projects[0] && (
            <div
              style={{
                padding: "0.75rem",
                background: "#0f0f11",
                border: "1px solid #27272a",
              }}
            >
              <h4
                style={{
                  fontSize: "0.9375rem",
                  fontWeight: 600,
                  color: "#fafafa",
                  margin: "0 0 0.375rem",
                }}
              >
                {d.projects[0].name}
              </h4>
              <p style={{ fontSize: "0.75rem", color: "#71717a", margin: 0 }}>
                {d.projects[0].description}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
