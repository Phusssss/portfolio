"use client";

import { SocialMediaData, defaultData } from "./types";
import { PreviewProps } from "@/types";

export function Preview({ data }: PreviewProps) {
  const d: SocialMediaData = {
    profile: { ...defaultData.profile, ...(data?.profile || {}) },
    social: { ...defaultData.social, ...(data?.social || {}) },
    skills: data?.skills ?? defaultData.skills,
    research: data?.research ?? defaultData.research,
    activities: data?.activities ?? defaultData.activities,
    experience: data?.experience ?? defaultData.experience,
    education: data?.education ?? defaultData.education,
  };

  return (
    <div style={{ background: "#fafafa", minHeight: "100vh", fontFamily: "'Be Vietnam Pro', system-ui, sans-serif", color: "#1a1a1a" }}>
      {/* HERO */}
      <section style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center", padding: "8vh 6%", maxWidth: 1100, margin: "0 auto" }}>
        <div>
          <div style={{ width: 280, height: 340, background: "linear-gradient(135deg, #9B1E21, #7a1719)", position: "relative", overflow: "hidden", borderRadius: 8 }}>
            <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "8rem", fontWeight: 800, color: "#fafafa", opacity: 0.1 }}>
              {d.profile.name.charAt(0)}
            </div>
            <div style={{ position: "absolute", bottom: 24, left: 24, color: "#fafafa", fontSize: ".6875rem", fontWeight: 600, letterSpacing: ".1em", textTransform: "uppercase" }}>
              {d.profile.title}
            </div>
          </div>
        </div>
        <div>
          <div style={{ fontSize: ".6875rem", fontWeight: 600, letterSpacing: ".15em", textTransform: "uppercase", color: "#9B1E21", marginBottom: "1rem" }}>
            {d.profile.major}
          </div>
          <h1 style={{ fontSize: "clamp(2.5rem, 5.5vw, 4.5rem)", fontWeight: 800, lineHeight: 1, letterSpacing: "-.03em" }}>
            {d.profile.name}
          </h1>
          <div style={{ width: 40, height: 2, background: "#9B1E21", margin: "1.5rem 0" }} />
          <p style={{ fontSize: ".9375rem", lineHeight: 1.75, color: "#666", maxWidth: 440 }}>{d.profile.bio}</p>
          <div style={{ display: "flex", gap: "1.5rem", marginTop: "1.5rem", fontSize: ".8125rem", color: "#888" }}>
            <span>MSSV: {d.profile.studentId}</span>
            <span>{d.profile.course}</span>
            <span>{d.profile.email}</span>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: "1.5rem" }}>
            {d.skills.slice(0, 8).map((s) => (
              <span key={s} style={{ fontSize: ".6875rem", fontWeight: 500, padding: "5px 14px", border: "1px solid rgba(155,30,33,.15)", color: "#9B1E21", borderRadius: 4 }}>{s}</span>
            ))}
          </div>
        </div>
      </section>

      {/* RESEARCH */}
      {d.research.length > 0 && (
        <section style={{ padding: "8vh 6%", maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ fontSize: ".6875rem", fontWeight: 600, letterSpacing: ".15em", textTransform: "uppercase", color: "#9B1E21", marginBottom: "1rem" }}>Nghiên cứu khoa học</div>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800 }}>Đề tài nghiên cứu</h2>
          <div style={{ width: 40, height: 2, background: "#9B1E21", margin: "1.5rem 0" }} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginTop: "2rem" }}>
            {d.research.map((r, i) => (
              <div key={i} style={{ background: "#fff", border: "1px solid rgba(155,30,33,.06)", overflow: "hidden", borderRadius: 8 }}>
                {r.image && <img src={r.image} alt={r.title} style={{ width: "100%", height: 200, objectFit: "cover", display: "block" }} />}
                {!r.image && <div style={{ width: "100%", height: 200, background: "linear-gradient(135deg, #9B1E21, #7a1719)" }} />}
                <div style={{ padding: 20 }}>
                  {r.date && <div style={{ fontSize: ".625rem", fontWeight: 600, color: "#9B1E21", marginBottom: 6 }}>{r.date}</div>}
                  <div style={{ fontSize: "1.125rem", fontWeight: 700, lineHeight: 1.3 }}>{r.title}</div>
                  <p style={{ fontSize: ".8125rem", lineHeight: 1.65, color: "#666", marginTop: 8 }}>{r.description}</p>
                  {r.tags.length > 0 && (
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginTop: 10 }}>
                      {r.tags.map((tag) => (
                        <span key={tag} style={{ fontSize: ".5625rem", fontWeight: 500, padding: "3px 8px", background: "rgba(155,30,33,.05)", color: "#9B1E21", borderRadius: 3 }}>{tag}</span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ACTIVITIES */}
      {d.activities.length > 0 && (
        <section style={{ background: "linear-gradient(135deg, #2a0e0f, #1a0808)", color: "#fafafa", padding: "8vh 6%" }}>
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <div style={{ fontSize: ".6875rem", fontWeight: 600, letterSpacing: ".15em", textTransform: "uppercase", color: "rgba(255,255,255,.4)", marginBottom: "1rem" }}>Hoạt động nổi bật</div>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800 }}>Thành tích & Hoạt động</h2>
            <div style={{ width: 40, height: 2, background: "rgba(255,255,255,.3)", margin: "1.5rem 0" }} />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginTop: "2rem" }}>
              {d.activities.map((a, i) => (
                <div key={i} style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.06)", overflow: "hidden", borderRadius: 8 }}>
                  {a.image && <img src={a.image} alt={a.title} style={{ width: "100%", height: 200, objectFit: "cover", display: "block" }} />}
                  {!a.image && <div style={{ width: "100%", height: 200, background: "linear-gradient(135deg, rgba(155,30,33,.25), rgba(107,21,23,.25))" }} />}
                  <div style={{ padding: 20 }}>
                    {a.date && <div style={{ fontSize: ".625rem", fontWeight: 600, color: "rgba(255,255,255,.35)", marginBottom: 6 }}>{a.date}</div>}
                    <div style={{ fontSize: "1.125rem", fontWeight: 700, lineHeight: 1.3, color: "#fafafa" }}>{a.title}</div>
                    <p style={{ fontSize: ".8125rem", lineHeight: 1.65, color: "rgba(255,255,255,.4)", marginTop: 8 }}>{a.description}</p>
                    {a.role && <div style={{ fontSize: ".75rem", fontWeight: 600, color: "rgba(255,255,255,.55)", marginTop: 8 }}>{a.role}</div>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* EXPERIENCE */}
      <section style={{ padding: "10vh 6%", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ fontSize: ".6875rem", fontWeight: 600, letterSpacing: ".15em", textTransform: "uppercase", color: "#9B1E21", marginBottom: "1rem" }}>Kinh nghiệm</div>
        <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800 }}>Kinh nghiệm hoạt động</h2>
        <div style={{ width: 40, height: 2, background: "#9B1E21", margin: "1.5rem 0" }} />
        {d.experience.map((exp, i) => (
          <div key={i} style={{ borderTop: "1px solid rgba(155,30,33,.06)", padding: "1.5rem 0", display: "grid", gridTemplateColumns: "140px 1fr", gap: "1.5rem" }}>
            <div style={{ fontSize: ".8125rem", color: "#9B1E21", fontWeight: 500 }}>{exp.duration}</div>
            <div>
              <div style={{ fontSize: "1rem", fontWeight: 600 }}>{exp.position}</div>
              <div style={{ fontSize: ".8125rem", color: "#9B1E21", marginTop: 2 }}>{exp.company}</div>
              <p style={{ fontSize: ".8125rem", lineHeight: 1.7, color: "#666", marginTop: 8 }}>{exp.description}</p>
            </div>
          </div>
        ))}
      </section>

      {/* FOOTER */}
      <footer style={{ background: "linear-gradient(135deg, #9B1E21, #6b1517)", padding: "4rem 0", textAlign: "center" }}>
        <div style={{ fontSize: ".6875rem", fontWeight: 600, letterSpacing: ".15em", textTransform: "uppercase", color: "rgba(255,255,255,.4)", marginBottom: "1rem" }}>Liên hệ</div>
        <h2 style={{ fontSize: "clamp(1.75rem, 4vw, 3rem)", fontWeight: 800, color: "#fafafa" }}>Kết nối với tôi</h2>
        <div style={{ width: 40, height: 2, background: "rgba(255,255,255,.3)", margin: "1.5rem auto" }} />
        <p style={{ fontSize: ".875rem", lineHeight: 1.7, color: "rgba(255,255,255,.5)", maxWidth: 440, margin: "0 auto" }}>{d.profile.bio}</p>
        <div style={{ display: "flex", justifyContent: "center", gap: "2rem", marginTop: "2rem" }}>
          {d.social.instagram && <a href={d.social.instagram} target="_blank" rel="noopener noreferrer" style={{ fontSize: ".75rem", fontWeight: 500, color: "rgba(255,255,255,.45)", textDecoration: "none" }}>Instagram</a>}
          {d.social.tiktok && <a href={d.social.tiktok} target="_blank" rel="noopener noreferrer" style={{ fontSize: ".75rem", fontWeight: 500, color: "rgba(255,255,255,.45)", textDecoration: "none" }}>TikTok</a>}
          {d.social.youtube && <a href={d.social.youtube} target="_blank" rel="noopener noreferrer" style={{ fontSize: ".75rem", fontWeight: 500, color: "rgba(255,255,255,.45)", textDecoration: "none" }}>YouTube</a>}
          {d.social.linkedin && <a href={d.social.linkedin} target="_blank" rel="noopener noreferrer" style={{ fontSize: ".75rem", fontWeight: 500, color: "rgba(255,255,255,.45)", textDecoration: "none" }}>LinkedIn</a>}
        </div>
        <div style={{ marginTop: "3rem", fontSize: ".8125rem", color: "rgba(255,255,255,.25)" }}>
          &copy; {new Date().getFullYear()} {d.profile.name} — Trường XXX-XXX
        </div>
      </footer>
    </div>
  );
}
