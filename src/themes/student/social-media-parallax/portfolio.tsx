"use client";

import { useRef, useEffect, useState } from "react";
import { SocialMediaData, defaultData } from "./types";
import { PortfolioProps } from "@/types";
import { Badge3D } from "./Badge3D";

export function Portfolio({ data }: PortfolioProps) {
  const d: SocialMediaData = {
    profile: { ...defaultData.profile, ...(data?.profile || {}) },
    social: { ...defaultData.social, ...(data?.social || {}) },
    skills: data?.skills ?? defaultData.skills,
    research: data?.research ?? defaultData.research,
    activities: data?.activities ?? defaultData.activities,
    experience: data?.experience ?? defaultData.experience,
    education: data?.education ?? defaultData.education,
  };

  const [visibleSections, setVisibleSections] = useState<Set<number>>(new Set());
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = Number(entry.target.getAttribute("data-section"));
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set([...prev, idx]));
          }
        });
      },
      { threshold: 0.15 }
    );
    sectionRefs.current.forEach((el) => { if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  function isVisible(idx: number) {
    return visibleSections.has(idx);
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@300;400;500;600;700;800&display=swap');

        *{box-sizing:border-box;margin:0;padding:0}
        html{scroll-behavior:smooth}
        .yr{font-family:'Be Vietnam Pro',system-ui,sans-serif;background:#fafafa;color:#1a1a1a;min-height:100vh;overflow-x:hidden}
        .yr-section{padding:6rem 6%;max-width:1100px;margin:0 auto}
        .yr-label{font-size:.75rem;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#9B1E21;margin-bottom:.75rem}
        .yr-heading{font-size:clamp(2rem,5vw,3.25rem);font-weight:800;line-height:1.15;letter-spacing:-.02em;color:#1a1a1a}
        .yr-rule{width:40px;height:2px;background:#9B1E21;margin:1.25rem 0}

        /* NAV */
        .yr-nav{position:fixed;top:0;left:0;right:0;height:56px;background:rgba(155,30,33,.97);backdrop-filter:blur(12px);display:flex;align-items:center;justify-content:space-between;padding:0 2rem;z-index:100;box-shadow:0 2px 20px rgba(0,0,0,.15)}
        .yr-nav-logo{font-size:1rem;font-weight:700;color:#fff;display:flex;align-items:center;gap:.5rem}
        .yr-nav-logo span{opacity:.65;font-weight:400}
        .yr-nav-links{display:flex;gap:2rem}
        .yr-nav-link{font-size:.75rem;font-weight:500;color:rgba(255,255,255,.6);text-decoration:none;transition:color .2s;position:relative;padding:.25rem 0}
        .yr-nav-link::after{content:'';position:absolute;bottom:0;left:0;width:0;height:2px;background:#fff;transition:width .25s cubic-bezier(.4,0,.2,1)}
        .yr-nav-link:hover{color:#fff}
        .yr-nav-link:hover::after{width:100%}

        /* HERO */
        .yr-hero{display:grid;grid-template-columns:1fr 1fr;gap:4rem;align-items:center;padding-top:56px;min-height:100vh}
        .yr-hero-left{position:relative;height:520px}
        .yr-hero-right{padding-left:2rem}
        .yr-name{font-size:clamp(2.5rem,5.5vw,4rem);font-weight:800;line-height:1.05;letter-spacing:-.03em;color:#1a1a1a;margin-bottom:.5rem}
        .yr-subtitle{font-size:1.125rem;font-weight:500;color:#9B1E21;margin-bottom:.75rem}
        .yr-bio{font-size:1rem;line-height:1.8;color:#555;max-width:460px}
        .yr-meta{display:flex;flex-wrap:wrap;gap:1.25rem;margin-top:2rem;font-size:.8125rem;color:#777}
        .yr-meta-item{display:flex;align-items:center;gap:8px;padding:6px 12px;background:rgba(155,30,33,.04);border-radius:6px;transition:background .2s}
        .yr-meta-item:hover{background:rgba(155,30,33,.08)}
        .yr-meta-icon{width:15px;height:15px;color:#9B1E21;flex-shrink:0}
        .yr-skills{display:flex;flex-wrap:wrap;gap:8px;margin-top:2rem}
        .yr-skill{font-size:.75rem;font-weight:500;padding:6px 16px;border:1px solid rgba(155,30,33,.12);color:#9B1E21;border-radius:6px;transition:all .25s cubic-bezier(.4,0,.2,1);cursor:pointer}
        .yr-skill:hover{background:#9B1E21;color:#fff;border-color:#9B1E21;transform:translateY(-2px);box-shadow:0 4px 12px rgba(155,30,33,.2)}

        /* DARK SECTION */
        .yr-dark{background:linear-gradient(160deg,#2a0e0f 0%,#1a0808 100%);color:#fafafa;position:relative;overflow:hidden}
        .yr-dark::before{content:'';position:absolute;top:-50%;right:-20%;width:500px;height:500px;border-radius:50%;background:rgba(155,30,33,.06);pointer-events:none}
        .yr-dark .yr-label{color:rgba(255,255,255,.4)}
        .yr-dark .yr-heading{color:#fafafa}

        /* CARDS */
        .yr-research-grid{display:grid;grid-template-columns:1fr 1fr;gap:1.5rem;margin-top:2rem}
        .yr-card{background:#fff;border:1px solid rgba(0,0,0,.04);overflow:hidden;border-radius:12px;transition:all .35s cubic-bezier(.4,0,.2,1);cursor:pointer}
        .yr-card:hover{transform:translateY(-6px);box-shadow:0 20px 50px rgba(155,30,33,.08),0 8px 20px rgba(0,0,0,.04)}
        .yr-card-img{width:100%;aspect-ratio:16/10;object-fit:cover;display:block;transition:transform .4s}
        .yr-card:hover .yr-card-img{transform:scale(1.03)}
        .yr-card-img-wrap{overflow:hidden}
        .yr-card-placeholder{width:100%;aspect-ratio:16/10;background:linear-gradient(135deg,#9B1E21 0%,#7a1719 100%);display:flex;align-items:center;justify-content:center}
        .yr-card-placeholder svg{width:48px;height:48px;color:rgba(255,255,255,.12)}
        .yr-card-body{padding:1.5rem}
        .yr-card-date{font-size:.6875rem;font-weight:600;letter-spacing:.06em;color:#9B1E21;margin-bottom:8px}
        .yr-card-title{font-size:1.125rem;font-weight:700;line-height:1.35;color:#1a1a1a;margin-bottom:8px}
        .yr-card-desc{font-size:.875rem;line-height:1.7;color:#666}
        .yr-card-role{font-size:.8125rem;font-weight:600;color:#9B1E21;margin-top:10px;display:flex;align-items:center;gap:6px}
        .yr-card-role::before{content:'';width:16px;height:1px;background:#9B1E21}
        .yr-card-tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}
        .yr-card-tag{font-size:.625rem;font-weight:500;padding:4px 10px;background:rgba(155,30,33,.05);color:#9B1E21;border-radius:4px}

        .yr-dark .yr-card{background:rgba(255,255,255,.03);border-color:rgba(255,255,255,.06)}
        .yr-dark .yr-card:hover{box-shadow:0 20px 50px rgba(0,0,0,.2)}
        .yr-dark .yr-card-title{color:#fafafa}
        .yr-dark .yr-card-desc{color:rgba(255,255,255,.45)}
        .yr-dark .yr-card-date{color:rgba(255,255,255,.35)}
        .yr-dark .yr-card-role{color:rgba(255,255,255,.6)}
        .yr-dark .yr-card-role::before{background:rgba(255,255,255,.3)}
        .yr-dark .yr-card-tag{background:rgba(255,255,255,.06);color:rgba(255,255,255,.5)}

        /* EXPERIENCE */
        .yr-exp-list{margin-top:2rem}
        .yr-exp-item{padding:1.75rem 1.5rem;display:grid;grid-template-columns:140px 1fr;gap:1.5rem;border-radius:8px;transition:background .2s}
        .yr-exp-item:hover{background:rgba(155,30,33,.02)}
        .yr-exp-item+.yr-exp-item{border-top:1px solid rgba(0,0,0,.04)}
        .yr-exp-dur{font-size:.8125rem;color:#9B1E21;font-weight:600}
        .yr-exp-pos{font-size:1.05rem;font-weight:700;color:#1a1a1a}
        .yr-exp-company{font-size:.875rem;color:#9B1E21;margin-top:4px;font-weight:500}
        .yr-exp-desc{font-size:.875rem;line-height:1.75;color:#666;margin-top:10px}

        /* FOOTER */
        .yr-footer{background:linear-gradient(160deg,#9B1E21 0%,#6b1517 100%);text-align:center;padding:6rem 6%;position:relative;overflow:hidden}
        .yr-footer::before{content:'';position:absolute;bottom:-100px;left:-100px;width:300px;height:300px;border-radius:50%;background:rgba(255,255,255,.03);pointer-events:none}
        .yr-footer::after{content:'';position:absolute;top:-80px;right:-80px;width:250px;height:250px;border-radius:50%;background:rgba(255,255,255,.02);pointer-events:none}
        .yr-footer-links{display:flex;justify-content:center;gap:2rem;margin-top:2rem}
        .yr-footer-links a{font-size:.8125rem;font-weight:500;color:rgba(255,255,255,.5);text-decoration:none;transition:all .2s;padding:.5rem 0}
        .yr-footer-links a:hover{color:#fff;transform:translateY(-2px)}
        .yr-footer-copy{margin-top:3rem;font-size:.8125rem;color:rgba(255,255,255,.3);padding-top:2rem;border-top:1px solid rgba(255,255,255,.08)}

        /* ANIMATIONS */
        .yr-fade{opacity:0;transform:translateY(20px);transition:opacity .7s cubic-bezier(.2,.8,.2,1),transform .7s cubic-bezier(.2,.8,.2,1)}
        .yr-fade.visible{opacity:1;transform:translateY(0)}
        .yr-fade-delay-1{transition-delay:.1s}
        .yr-fade-delay-2{transition-delay:.2s}

        @media(prefers-reduced-motion:reduce){
          .yr-fade{opacity:1;transform:none;transition:none}
          .yr-card:hover,.yr-skill:hover,.yr-footer-links a:hover{transform:none}
          html{scroll-behavior:auto}
        }

        @media(max-width:1024px){
          .yr-hero{gap:3rem}
          .yr-hero-left{height:420px}
        }
        @media(max-width:768px){
          .yr-hero{grid-template-columns:1fr;gap:2rem;padding-top:56px;min-height:auto;padding-bottom:4rem}
          .yr-hero-left{height:350px}
          .yr-hero-right{padding-left:0}
          .yr-research-grid{grid-template-columns:1fr}
          .yr-exp-item{grid-template-columns:1fr;gap:.5rem}
          .yr-nav-links{gap:1rem}
          .yr-nav-link{font-size:.6875rem}
          .yr-section{padding:4rem 5%}
        }
        @media(max-width:480px){
          .yr-nav{padding:0 1rem}
          .yr-nav-links{display:none}
          .yr-hero-left{height:300px}
          .yr-name{font-size:2rem}
          .yr-meta{flex-direction:column;gap:.5rem}
          .yr-footer-links{flex-wrap:wrap;gap:1rem}
        }
      `}</style>

      {/* NAV */}
      <nav className="yr-nav">
        <div className="yr-nav-logo"><span>Trường</span> XXX-XXX</div>
        <div className="yr-nav-links">
          <a href="#hero" className="yr-nav-link">Giới thiệu</a>
          <a href="#research" className="yr-nav-link">Nghiên cứu</a>
          <a href="#activities" className="yr-nav-link">Hoạt động</a>
          <a href="#experience" className="yr-nav-link">Kinh nghiệm</a>
        </div>
      </nav>

      <Badge3D
        name={d.profile.name}
        title={d.profile.title}
        email={d.profile.email}
        avatarUrl={d.profile.avatar}
      />

      <div className="yr">
        {/* HERO */}
        <section
          id="hero"
          ref={(el) => { sectionRefs.current[0] = el; }}
          data-section={0}
          className={`yr-section yr-hero yr-fade ${isVisible(0) ? "visible" : ""}`}
        >
          <div className="yr-hero-left" />
          <div className="yr-hero-right">
            <div className="yr-subtitle">{d.profile.major}</div>
            <h1 className="yr-name">{d.profile.name}</h1>
            <div className="yr-rule" />
            <p className="yr-bio">{d.profile.bio}</p>
            <div className="yr-meta">
              {d.profile.studentId && (
                <span className="yr-meta-item">
                  <svg className="yr-meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
                  MSSV: {d.profile.studentId}
                </span>
              )}
              {d.profile.course && (
                <span className="yr-meta-item">
                  <svg className="yr-meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
                  {d.profile.course}
                </span>
              )}
              {d.profile.location && (
                <span className="yr-meta-item">
                  <svg className="yr-meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  {d.profile.location}
                </span>
              )}
              {d.profile.email && (
                <span className="yr-meta-item">
                  <svg className="yr-meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                  {d.profile.email}
                </span>
              )}
            </div>
            <div className="yr-skills">
              {d.skills.slice(0, 8).map((s) => (
                <span key={s} className="yr-skill">{s}</span>
              ))}
            </div>
          </div>
        </section>

        {/* RESEARCH */}
        {d.research.length > 0 && (
          <section
            id="research"
            ref={(el) => { sectionRefs.current[1] = el; }}
            data-section={1}
            className={`yr-section yr-fade ${isVisible(1) ? "visible" : ""}`}
          >
            <div className="yr-label">Nghiên cứu khoa học</div>
            <h2 className="yr-heading">Đề tài nghiên cứu</h2>
            <div className="yr-rule" />
            <p style={{ fontSize: ".875rem", lineHeight: 1.7, color: "#666" }}>
              Các đề tài nghiên cứu đã và đang thực hiện.
            </p>
            <div className="yr-research-grid">
              {d.research.map((r, i) => (
                <div key={i} className="yr-card">
                  <div className="yr-card-img-wrap">
                    {r.image ? (
                      <img src={r.image} alt={r.title} className="yr-card-img" loading="lazy" />
                    ) : (
                      <div className="yr-card-placeholder">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18"/></svg>
                      </div>
                    )}
                  </div>
                  <div className="yr-card-body">
                    {r.date && <div className="yr-card-date">{r.date}</div>}
                    <div className="yr-card-title">{r.title}</div>
                    <div className="yr-card-desc">{r.description}</div>
                    {r.tags.length > 0 && (
                      <div className="yr-card-tags">
                        {r.tags.map((tag) => (
                          <span key={tag} className="yr-card-tag">{tag}</span>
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
          <section
            id="activities"
            ref={(el) => { sectionRefs.current[2] = el; }}
            data-section={2}
            className={`yr-section yr-dark yr-fade ${isVisible(2) ? "visible" : ""}`}
            style={{ maxWidth: "none", padding: "8vh 6%" }}
          >
            <div style={{ maxWidth: 1100, margin: "0 auto" }}>
              <div className="yr-label">Hoạt động nổi bật</div>
              <h2 className="yr-heading">Thành tích & Hoạt động</h2>
              <div className="yr-rule" style={{ background: "rgba(255,255,255,.3)" }} />
              <p style={{ fontSize: ".875rem", lineHeight: 1.7, color: "rgba(255,255,255,.4)" }}>
                Các hoạt động tiêu biểu và thành tích đạt được.
              </p>
              <div className="yr-research-grid">
                {d.activities.map((a, i) => (
                <div key={i} className="yr-card">
                  <div className="yr-card-img-wrap">
                    {a.image ? (
                      <img src={a.image} alt={a.title} className="yr-card-img" loading="lazy" />
                    ) : (
                      <div className="yr-card-placeholder" style={{ background: "linear-gradient(135deg, rgba(155,30,33,.25) 0%, rgba(107,21,23,.25) 100%)" }}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                      </div>
                    )}
                  </div>
                    <div className="yr-card-body">
                      {a.date && <div className="yr-card-date">{a.date}</div>}
                      <div className="yr-card-title">{a.title}</div>
                      <div className="yr-card-desc">{a.description}</div>
                      {a.role && <div className="yr-card-role">{a.role}</div>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* EXPERIENCE */}
        <section
          id="experience"
          ref={(el) => { sectionRefs.current[3] = el; }}
          data-section={3}
          className={`yr-section yr-fade ${isVisible(3) ? "visible" : ""}`}
        >
          <div className="yr-label">Kinh nghiệm</div>
          <h2 className="yr-heading">Kinh nghiệm hoạt động</h2>
          <div className="yr-rule" />
          <div className="yr-exp-list">
            {d.experience.map((exp, i) => (
              <div key={i} className="yr-exp-item">
                <div className="yr-exp-dur">{exp.duration}</div>
                <div>
                  <div className="yr-exp-pos">{exp.position}</div>
                  <div className="yr-exp-company">{exp.company}</div>
                  <p className="yr-exp-desc">{exp.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FOOTER */}
        <footer
          ref={(el) => { sectionRefs.current[4] = el as HTMLElement; }}
          data-section={4}
          className={`yr-footer yr-fade ${isVisible(4) ? "visible" : ""}`}
        >
          <div className="yr-label" style={{ color: "rgba(255,255,255,.4)" }}>Liên hệ</div>
          <h2 className="yr-heading" style={{ fontSize: "clamp(1.75rem,4vw,3rem)", color: "#fafafa" }}>
            Kết nối với tôi
          </h2>
          <div className="yr-rule" style={{ margin: "1.5rem auto", background: "rgba(255,255,255,.3)" }} />
          <p style={{ fontSize: ".875rem", lineHeight: 1.7, color: "rgba(255,255,255,.5)", maxWidth: 440, margin: "0 auto" }}>
            {d.profile.bio}
          </p>
          <div className="yr-footer-links">
            {d.social.instagram && <a href={d.social.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>}
            {d.social.tiktok && <a href={d.social.tiktok} target="_blank" rel="noopener noreferrer">TikTok</a>}
            {d.social.youtube && <a href={d.social.youtube} target="_blank" rel="noopener noreferrer">YouTube</a>}
            {d.social.linkedin && <a href={d.social.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>}
            {d.social.twitter && <a href={d.social.twitter} target="_blank" rel="noopener noreferrer">Twitter</a>}
          </div>
          <div className="yr-footer-copy">
            &copy; {new Date().getFullYear()} {d.profile.name} — Trường XXX-XXX
          </div>
        </footer>
      </div>
    </>
  );
}
