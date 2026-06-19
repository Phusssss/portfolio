"use client";

import { AutomotiveTechData, defaultData } from "./types";
import { EditorProps } from "@/types";

export function Editor({ data, onChange }: EditorProps) {
  const d: AutomotiveTechData = {
    profile: { ...defaultData.profile, ...(data?.profile || {}) },
    skills: data?.skills ?? defaultData.skills,
    certifications: data?.certifications ?? defaultData.certifications,
    projects: data?.projects ?? defaultData.projects,
    experience: data?.experience ?? defaultData.experience,
    education: data?.education ?? defaultData.education,
    social: { ...defaultData.social, ...(data?.social || {}) },
  };

  const updateProfile = (field: string, value: string) => {
    onChange({
      ...data,
      profile: { ...d.profile, [field]: value },
    });
  };

  const updateSocial = (field: string, value: string) => {
    onChange({
      ...data,
      social: { ...d.social, [field]: value },
    });
  };

  const updateSkills = (skills: string[]) => {
    onChange({
      ...data,
      skills,
    });
  };

  const addSkill = (skill: string) => {
    if (skill && !d.skills.includes(skill)) {
      updateSkills([...d.skills, skill]);
    }
  };

  const removeSkill = (index: number) => {
    updateSkills(d.skills.filter((_, i) => i !== index));
  };

  const inputStyle = {
    width: "100%",
    padding: "0.5rem 0.75rem",
    background: "rgba(15, 23, 42, 0.5)",
    border: "1px solid rgba(51, 102, 255, 0.2)",
    borderRadius: "6px",
    color: "#f8fafc",
    fontSize: "0.875rem",
    fontFamily: "'Roboto Mono', monospace",
    outline: "none",
  };

  const labelStyle = {
    display: "block",
    fontSize: "0.6875rem",
    fontWeight: 600,
    letterSpacing: "0.1em",
    textTransform: "uppercase" as const,
    color: "#64748b",
    marginBottom: "0.5rem",
  };

  const sectionStyle = {
    marginBottom: "1.5rem",
  };

  return (
    <div
      style={{
        fontFamily: "'Roboto Mono', monospace",
        background: "#0a0a0f",
        color: "#e2e8f0",
        padding: "1.5rem",
        minHeight: "100vh",
      }}
    >
      <h2
        style={{
          fontFamily: "'Exo', sans-serif",
          fontSize: "1.25rem",
          fontWeight: 700,
          color: "#f8fafc",
          marginBottom: "1.5rem",
        }}
      >
        Edit Portfolio
      </h2>

      {/* Profile Section */}
      <div style={sectionStyle}>
        <h3
          style={{
            fontFamily: "'Exo', sans-serif",
            fontSize: "0.875rem",
            fontWeight: 600,
            color: "#3366ff",
            marginBottom: "1rem",
          }}
        >
          Profile Information
        </h3>

        <div style={{ marginBottom: "1rem" }}>
          <label style={labelStyle}>Full Name</label>
          <input
            type="text"
            value={d.profile.name}
            onChange={(e) => updateProfile("name", e.target.value)}
            style={inputStyle}
          />
        </div>

        <div style={{ marginBottom: "1rem" }}>
          <label style={labelStyle}>Title</label>
          <input
            type="text"
            value={d.profile.title}
            onChange={(e) => updateProfile("title", e.target.value)}
            style={inputStyle}
          />
        </div>

        <div style={{ marginBottom: "1rem" }}>
          <label style={labelStyle}>Bio</label>
          <textarea
            value={d.profile.bio}
            onChange={(e) => updateProfile("bio", e.target.value)}
            rows={4}
            style={{ ...inputStyle, resize: "vertical" }}
          />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          <div>
            <label style={labelStyle}>Email</label>
            <input
              type="email"
              value={d.profile.email}
              onChange={(e) => updateProfile("email", e.target.value)}
              style={inputStyle}
            />
          </div>
          <div>
            <label style={labelStyle}>Phone</label>
            <input
              type="tel"
              value={d.profile.phone}
              onChange={(e) => updateProfile("phone", e.target.value)}
              style={inputStyle}
            />
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginTop: "1rem" }}>
          <div>
            <label style={labelStyle}>Location</label>
            <input
              type="text"
              value={d.profile.location}
              onChange={(e) => updateProfile("location", e.target.value)}
              style={inputStyle}
            />
          </div>
          <div>
            <label style={labelStyle}>University</label>
            <input
              type="text"
              value={d.profile.university}
              onChange={(e) => updateProfile("university", e.target.value)}
              style={inputStyle}
            />
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem", marginTop: "1rem" }}>
          <div>
            <label style={labelStyle}>Major</label>
            <input
              type="text"
              value={d.profile.major}
              onChange={(e) => updateProfile("major", e.target.value)}
              style={inputStyle}
            />
          </div>
          <div>
            <label style={labelStyle}>GPA</label>
            <input
              type="text"
              value={d.profile.gpa}
              onChange={(e) => updateProfile("gpa", e.target.value)}
              style={inputStyle}
            />
          </div>
          <div>
            <label style={labelStyle}>Graduation Year</label>
            <input
              type="text"
              value={d.profile.graduationYear}
              onChange={(e) => updateProfile("graduationYear", e.target.value)}
              style={inputStyle}
            />
          </div>
        </div>
      </div>

      {/* Social Links */}
      <div style={sectionStyle}>
        <h3
          style={{
            fontFamily: "'Exo', sans-serif",
            fontSize: "0.875rem",
            fontWeight: 600,
            color: "#3366ff",
            marginBottom: "1rem",
          }}
        >
          Social Links
        </h3>

        <div style={{ marginBottom: "1rem" }}>
          <label style={labelStyle}>LinkedIn URL</label>
          <input
            type="url"
            value={d.social.linkedin}
            onChange={(e) => updateSocial("linkedin", e.target.value)}
            style={inputStyle}
          />
        </div>

        <div style={{ marginBottom: "1rem" }}>
          <label style={labelStyle}>GitHub URL</label>
          <input
            type="url"
            value={d.social.github}
            onChange={(e) => updateSocial("github", e.target.value)}
            style={inputStyle}
          />
        </div>

        <div>
          <label style={labelStyle}>Website URL</label>
          <input
            type="url"
            value={d.social.website}
            onChange={(e) => updateSocial("website", e.target.value)}
            style={inputStyle}
          />
        </div>
      </div>

      {/* Skills */}
      <div style={sectionStyle}>
        <h3
          style={{
            fontFamily: "'Exo', sans-serif",
            fontSize: "0.875rem",
            fontWeight: 600,
            color: "#3366ff",
            marginBottom: "1rem",
          }}
        >
          Technical Skills
        </h3>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1rem" }}>
          {d.skills.map((skill, i) => (
            <span
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.375rem 0.75rem",
                background: "rgba(51, 102, 255, 0.1)",
                border: "1px solid rgba(51, 102, 255, 0.2)",
                borderRadius: "6px",
                fontSize: "0.75rem",
                color: "#3366ff",
              }}
            >
              {skill}
              <button
                onClick={() => removeSkill(i)}
                style={{
                  background: "none",
                  border: "none",
                  color: "#64748b",
                  cursor: "pointer",
                  padding: 0,
                  fontSize: "1rem",
                  lineHeight: 1,
                }}
              >
                ×
              </button>
            </span>
          ))}
        </div>

        <div style={{ display: "flex", gap: "0.5rem" }}>
          <input
            type="text"
            placeholder="Add a skill..."
            id="new-skill"
            style={{ ...inputStyle, flex: 1 }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                const input = e.target as HTMLInputElement;
                addSkill(input.value);
                input.value = "";
              }
            }}
          />
          <button
            onClick={() => {
              const input = document.getElementById("new-skill") as HTMLInputElement;
              if (input) {
                addSkill(input.value);
                input.value = "";
              }
            }}
            style={{
              padding: "0.5rem 1rem",
              background: "#3366ff",
              border: "none",
              borderRadius: "6px",
              color: "#fff",
              fontSize: "0.75rem",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
