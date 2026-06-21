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

  // Vision Zoom refs & state
  const vwRef = useRef<HTMLDivElement>(null);
  const vsRef = useRef<HTMLDivElement>(null);
  const vgRef = useRef<HTMLDivElement>(null);
  const vdRef = useRef<HTMLDivElement>(null);
  const vpRef = useRef<HTMLDivElement>(null);
  const gcRefs = useRef<(HTMLDivElement|null)[]>([]);
  const zcRefs = useRef<(HTMLDivElement|null)[]>([]);
  const [vzIdx, setVzIdx] = useState(0);

  // Vision Zoom data (mutable ref for rAF loop)
  const vzData = useRef({ sY: 0, tY: 0, animating: false, offsets: [] as {cx:number,cy:number}[] });

  // Hero fade observer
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

  // Vision Zoom scroll handler (direct DOM manipulation + rAF)
  useEffect(() => {
    const dd = vzData.current;
    const clamp = (v:number,a:number,b:number) => Math.max(a,Math.min(b,v));
    const lerp = (a:number,b:number,t:number) => a+(b-a)*clamp(t,0,1);
    const ease = (t:number) => t<.5?2*t*t:-1+(4-2*t)*t;
    const N = 5, SC = 1400, MX = SC * N;

    const measure = () => {
      const g = vgRef.current;
      if (!g) return;
      g.style.transform = 'none';
      const r = g.getBoundingClientRect();
      const cx = r.left + r.width/2, cy = r.top + r.height/2;
      dd.offsets = gcRefs.current.map(c => {
        if (!c) return {cx:0,cy:0};
        const rr = c.getBoundingClientRect();
        return {cx: rr.left+rr.width/2-cx, cy: rr.top+rr.height/2-cy};
      });
      render(dd.sY);
    };

    const render = (sY: number) => {
      const wr = vwRef.current, st = vsRef.current, gr = vgRef.current;
      const dm = vdRef.current, pr = vpRef.current;
      if (!wr||!st||!gr) return;
      const s = sY - wr.offsetTop;

      if (s < 0 || s > MX + window.innerHeight) {
        if (dm) dm.style.opacity = '0';
        gr.style.transform = 'none';
        zcRefs.current.forEach(zc => {
          if (!zc) return; zc.style.display = 'none';
          zc.querySelector('.vz-content-scroll')?.classList.remove('show');
        });
        gcRefs.current.forEach(gc => { if (gc) gc.style.opacity = '1'; });
        return;
      }

      const cs = clamp(s,0,MX-1), ci = Math.floor(cs/SC), ls = cs%SC, t = ls/SC;
      setVzIdx(ci);
      if (pr) pr.style.width = `${(cs/MX)*100}%`;

      let zp = 0, sp = 0;
      if (t < .25) { zp = t/.25; }
      else if (t < .75) { zp = 1; sp = (t-.25)/.5; }
      else { zp = 1-(t-.75)/.25; sp = 1; }

      const ez = ease(zp);
      if (dm) dm.style.opacity = `${clamp(ez*.7,0,.7)}`;

      if (dd.offsets[ci]) {
        const o = dd.offsets[ci];
        gr.style.transform = `scale(${lerp(1,2.8,ez)}) translate(${lerp(0,-o.cx,ez)}px,${lerp(0,-o.cy,ez)}px)`;
      }

      const sr = st.getBoundingClientRect();
      zcRefs.current.forEach((zc,i) => {
        const gc = gcRefs.current[i];
        if (!zc||!gc) return;
        const cl = zc.querySelector('.vz-content-scroll') as HTMLElement;
        const vl = zc.querySelector('.vz-vp-lock') as HTMLElement;
        if (!cl||!vl) return;

        if (i===ci && zp>0) {
          zc.style.display = 'block';
          const rr = gc.getBoundingClientRect();
          const src = { top:rr.top-sr.top, left:rr.left-sr.left, width:rr.width, height:rr.height };
          zc.style.top = `${lerp(src.top,0,ez)}px`;
          zc.style.left = `${lerp(src.left,0,ez)}px`;
          zc.style.width = `${lerp(src.width,window.innerWidth,ez)}px`;
          zc.style.height = `${lerp(src.height,window.innerHeight,ez)}px`;
          zc.style.borderRadius = `${lerp(20,0,ez)}px`;
          vl.style.top = `${-lerp(src.top,0,ez)}px`;
          vl.style.left = `${-lerp(src.left,0,ez)}px`;
          zp>=1 ? cl.classList.add('show') : cl.classList.remove('show');
          const ms = cl.scrollHeight - window.innerHeight;
          cl.style.transform = `translateY(${ms>0?-sp*ms:0}px)`;
          gc.style.opacity = '0';
          gcRefs.current.forEach((c,j) => { if(c&&j!==ci) c.style.opacity = `${lerp(1,.1,ez)}`; });
        } else {
          zc.style.display = 'none';
          cl.classList.remove('show');
          if(i!==ci && gc) gc.style.opacity = `${lerp(1,.1,ez)}`;
        }
      });
    };

    const loop = () => {
      if (!dd.animating) return;
      const diff = dd.tY - dd.sY;
      dd.sY += diff * .07;
      if (Math.abs(diff) < .05) { dd.sY = dd.tY; dd.animating = false; }
      else { requestAnimationFrame(loop); }
      render(dd.sY);
    };

    const onScroll = () => {
      dd.tY = window.scrollY;
      if (!dd.animating) { dd.animating = true; requestAnimationFrame(loop); }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measure);
    const tid = setTimeout(measure, 150);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
      clearTimeout(tid);
    };
  }, []);

  function isVisible(idx: number) { return visibleSections.has(idx); }

  // Cards data
  const cards = [
    { id:0, tag:"Giới thiệu", title:d.profile.name, sub:d.profile.major },
    { id:1, tag:"Kỹ năng", title:"Chuyên môn & Công nghệ", sub:`${d.skills.length} kỹ năng` },
    { id:2, tag:"Nghiên cứu", title:"Đề tài & Công trình", sub:`${d.research.length} đề tài` },
    { id:3, tag:"Hoạt động", title:"Thành tích & Kinh nghiệm", sub:`${d.activities.length} hoạt động` },
    { id:4, tag:"Liên hệ", title:"Kết nối với tôi", sub:d.profile.email },
  ];

  const gridLayouts = [
    "col-start-1 col-end-2 row-start-1 row-end-3",
    "col-start-2 col-end-3 row-start-1 row-end-2",
    "col-start-3 col-end-4 row-start-1 row-end-2",
    "col-start-2 col-end-4 row-start-2 row-end-3",
    "col-start-4 col-end-5 row-start-1 row-end-3",
  ];

  const CARD_SCROLL = 1400;
  const MAX_SCROLL = CARD_SCROLL * cards.length;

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

        .yr-nav{position:fixed;top:0;left:0;right:0;height:56px;background:rgba(155,30,33,.97);backdrop-filter:blur(12px);display:flex;align-items:center;justify-content:space-between;padding:0 2rem;z-index:100;box-shadow:0 2px 20px rgba(0,0,0,.15)}
        .yr-nav-logo{font-size:1rem;font-weight:700;color:#fff;display:flex;align-items:center;gap:.5rem}
        .yr-nav-logo span{opacity:.65;font-weight:400}
        .yr-nav-links{display:flex;gap:2rem}
        .yr-nav-link{font-size:.75rem;font-weight:500;color:rgba(255,255,255,.6);text-decoration:none;transition:color .2s;position:relative;padding:.25rem 0}
        .yr-nav-link::after{content:'';position:absolute;bottom:0;left:0;width:0;height:2px;background:#fff;transition:width .25s cubic-bezier(.4,0,.2,1)}
        .yr-nav-link:hover{color:#fff}
        .yr-nav-link:hover::after{width:100%}

        .yr-hero{display:grid;grid-template-columns:1fr 1fr;gap:4rem;align-items:center;padding-top:56px;padding-bottom:0;min-height:100vh}
        .yr-hero-right{padding-left:2rem}
        .yr-name{font-size:clamp(2.5rem,5.5vw,4rem);font-weight:800;line-height:1.05;letter-spacing:-.03em;color:#1a1a1a;margin-bottom:.5rem}
        .yr-subtitle{font-size:1.125rem;font-weight:500;color:#9B1E21;margin-bottom:.75rem}
        .yr-bio{font-size:1rem;line-height:1.8;color:#555;max-width:460px}
        .yr-meta{display:flex;flex-wrap:wrap;gap:1.25rem;margin-top:2rem;font-size:.8125rem;color:#777}
        .yr-meta-item{display:flex;align-items:center;gap:8px;padding:6px 12px;background:rgba(155,30,33,.04);border-radius:6px}
        .yr-meta-item:hover{background:rgba(155,30,33,.08)}
        .yr-meta-icon{width:15px;height:15px;color:#9B1E21;flex-shrink:0}
        .yr-skills{display:flex;flex-wrap:wrap;gap:8px;margin-top:2rem}
        .yr-skill{font-size:.75rem;font-weight:500;padding:6px 16px;border:1px solid rgba(155,30,33,.12);color:#9B1E21;border-radius:6px;transition:all .25s cubic-bezier(.4,0,.2,1)}
        .yr-skill:hover{background:#9B1E21;color:#fff;border-color:#9B1E21;transform:translateY(-2px);box-shadow:0 4px 12px rgba(155,30,33,.2)}

        .yr-dark{background:linear-gradient(160deg,#2a0e0f 0%,#1a0808 100%);color:#fafafa;position:relative;overflow:hidden}
        .yr-dark::before{content:'';position:absolute;top:-50%;right:-20%;width:500px;height:500px;border-radius:50%;background:rgba(155,30,33,.06);pointer-events:none}
        .yr-dark .yr-label{color:rgba(255,255,255,.4)}
        .yr-dark .yr-heading{color:#fafafa}

        /* VISION ZOOM */
        .vz-wrapper{position:relative}
        .vz-sticky{position:sticky;top:0;height:100vh;width:100%;overflow:hidden;background:#f5f5f7;display:flex;align-items:center;justify-content:center}

        .vz-progress{position:absolute;top:0;left:0;width:100%;height:2px;background:rgba(0,0,0,.04);z-index:100}
        .vz-progress-bar{height:100%;width:0%;background:linear-gradient(90deg,#9B1E21,#c41e3a);transform-origin:left}

        .vz-dim{position:absolute;inset:0;background:rgba(0,0,0,.5);opacity:0;pointer-events:none;will-change:opacity;z-index:5}

        .vz-grid{display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(2,1fr);gap:1.25rem;width:90vw;max-width:1100px;height:75vh;max-height:600px;position:relative;z-index:10;transform-origin:center center;will-change:transform}

        .vz-grid-card{border-radius:20px;padding:1.5rem;display:flex;flex-direction:column;justify-content:flex-end;cursor:pointer;position:relative;overflow:hidden;background:#fff;border:1px solid rgba(0,0,0,.04);box-shadow:0 2px 8px rgba(0,0,0,.02);will-change:opacity}
        .vz-grid-card:hover{box-shadow:0 8px 24px rgba(155,30,33,.06)}
        .vz-grid-card .vz-card-bg{position:absolute;inset:0;opacity:.05;pointer-events:none;background:linear-gradient(135deg,#9B1E21,#c41e3a)}
        .vz-grid-card .vz-card-num{font-size:2.5rem;font-weight:800;letter-spacing:-.04em;color:rgba(155,30,33,.06);position:absolute;top:1rem;right:1rem;pointer-events:none}
        .vz-grid-card .vz-card-tag{font-size:.625rem;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:#9B1E21;margin-bottom:.5rem;position:relative;z-index:1}
        .vz-grid-card .vz-card-title{font-size:1.1rem;font-weight:700;color:#1a1a1a;line-height:1.25;position:relative;z-index:1}
        .vz-grid-card .vz-card-sub{font-size:.75rem;color:rgba(0,0,0,.4);margin-top:4px;position:relative;z-index:1}

        .vz-zoom-wrap{position:absolute;inset:0;z-index:30;pointer-events:none}
        .vz-zoom-card{position:absolute;background:#fff;border-radius:20px;overflow:hidden;will-change:top,left,width,height,border-radius;box-shadow:0 4px 40px rgba(0,0,0,.1)}
        .vz-vp-lock{width:100vw;height:100vh;position:absolute;top:0;left:0;overflow:hidden}
        .vz-content-scroll{width:100vw;padding:8vh 12% 12vh;display:flex;flex-direction:column;gap:1.5rem;will-change:transform;opacity:0;pointer-events:none;transition:opacity .45s cubic-bezier(.25,1,.5,1)}
        .vz-content-scroll.show{opacity:1;pointer-events:auto}

        .vz-ctag{font-size:.6875rem;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#9B1E21}
        .vz-ctitle{font-size:clamp(1.75rem,3.5vw,2.75rem);font-weight:800;line-height:1.1;letter-spacing:-.02em;color:#1a1a1a;max-width:600px}
        .vz-cdesc{font-size:.9375rem;line-height:1.75;color:rgba(0,0,0,.5);max-width:520px}

        .vz-cstats{display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;padding:1.25rem;background:rgba(0,0,0,.02);border-radius:16px;border:1px solid rgba(0,0,0,.04)}
        .vz-cstat-val{font-size:1.2rem;font-weight:700;color:#1a1a1a}
        .vz-cstat-lbl{font-size:.6875rem;color:rgba(0,0,0,.35);margin-top:2px}

        .vz-cskills{display:flex;flex-wrap:wrap;gap:8px}
        .vz-cskill{padding:8px 16px;border:1px solid rgba(155,30,33,.12);border-radius:8px;font-size:.8125rem;font-weight:500;color:#9B1E21;background:rgba(155,30,33,.03)}

        .vz-citems{display:flex;flex-direction:column;gap:.75rem;max-width:600px}
        .vz-citem{padding:1rem 1.25rem;border:1px solid rgba(0,0,0,.04);border-radius:12px}
        .vz-citem-title{font-size:.875rem;font-weight:700;color:#1a1a1a;margin-bottom:4px}
        .vz-citem-desc{font-size:.8125rem;color:rgba(0,0,0,.45);line-height:1.5}
        .vz-citem-meta{font-size:.6875rem;color:rgba(0,0,0,.25);margin-top:6px}

        .vz-cedu{padding:1.25rem;border:1px solid rgba(0,0,0,.04);border-radius:12px;display:inline-block}
        .vz-cedu-deg{font-size:1.1rem;font-weight:700;color:#1a1a1a}
        .vz-cedu-school{font-size:.875rem;color:rgba(0,0,0,.5);margin-top:4px}
        .vz-cedu-year{font-size:.75rem;color:#9B1E21;font-weight:600;margin-top:6px}

        .vz-csocial{display:flex;flex-wrap:wrap;gap:.75rem}
        .vz-csocial-link{width:48px;height:48px;border-radius:14px;border:1px solid rgba(155,30,33,.12);display:flex;align-items:center;justify-content:center;color:#9B1E21;text-decoration:none;transition:all .3s;font-size:.6875rem;font-weight:700}
        .vz-csocial-link:hover{background:#9B1E21;color:#fff;border-color:#9B1E21;transform:translateY(-2px);box-shadow:0 4px 12px rgba(155,30,33,.2)}

        .vz-dots{position:absolute;bottom:24px;left:50%;transform:translateX(-50%);display:flex;gap:8px;z-index:100}
        .vz-dot{width:8px;height:8px;border-radius:50%;background:rgba(0,0,0,.12);transition:all .4s cubic-bezier(.4,0,.2,1);cursor:pointer}
        .vz-dot.active{background:#9B1E21;transform:scale(1.4)}

        .yr-fade{opacity:0;transform:translateY(20px);transition:opacity .7s cubic-bezier(.2,.8,.2,1),transform .7s cubic-bezier(.2,.8,.2,1)}
        .yr-fade.visible{opacity:1;transform:translateY(0)}

        @media(prefers-reduced-motion:reduce){
          .yr-fade{opacity:1;transform:none;transition:none}
          .yr-skill:hover{transform:none}
          html{scroll-behavior:auto}
        }

        @media(max-width:768px){
          .vz-grid{gap:.75rem;width:95vw;height:70vh;max-height:500px}
          .vz-grid-card{padding:1rem;border-radius:14px}
          .vz-grid-card .vz-card-title{font-size:.875rem}
          .vz-grid-card .vz-card-sub{font-size:.6875rem}
          .vz-cstats{grid-template-columns:1fr}
          .vz-content-scroll{padding:6vh 6% 10vh}
        }
        @media(max-width:1024px){
          .yr-hero{gap:3rem}
          #hero{gap:3rem}
          .yr-hero-spacer{height:420px!important}
        }
        @media(max-width:768px){
          .yr-hero{grid-template-columns:1fr;gap:2rem;padding-top:56px;min-height:auto;padding-bottom:4rem}
          #hero{flex-direction:column!important;gap:2rem!important;padding:56px 5% 4rem!important;min-height:auto!important}
          .yr-hero-spacer{height:300px!important;width:100%!important;flex:none!important}
          #hero .yr-bio{max-width:100%!important}
          #hero .yr-hero-right{padding-left:0;width:100%}
          .yr-nav-links{gap:1rem}
          .yr-nav-link{font-size:.6875rem}
        }
        @media(max-width:480px){
          .yr-nav{padding:0 1rem}
          .yr-nav-links{display:none}
          #hero{flex-direction:column!important;padding:56px 4% 3rem!important;gap:1.5rem!important}
          .yr-hero-spacer{height:240px!important}
          .yr-name{font-size:2rem}
          .yr-meta{flex-direction:column;gap:.5rem}
        }
      `}</style>

      {/* NAV */}
      <nav className="yr-nav">
        <div className="yr-nav-logo"><span>Trường</span> XXX-XXX</div>
        <div className="yr-nav-links">
          <a href="#hero" className="yr-nav-link">Giới thiệu</a>
          <a href="#vz" className="yr-nav-link">Hành trình</a>
        </div>
      </nav>

      <div className="yr">
        {/* HERO */}
        <section
          id="hero"
          ref={(el) => { sectionRefs.current[0] = el; }}
          data-section={0}
          style={{ maxWidth: "none", margin: 0, padding: "56px 0 6rem", display: "flex", alignItems: "center", gap: "4rem", minHeight: "100vh", position: "relative" }}
          className={`yr-section yr-fade ${isVisible(0) ? "visible" : ""}`}
        >
          <Badge3D
            name={d.profile.name}
            title={d.profile.title}
            email={d.profile.email}
            avatarUrl={d.profile.avatar}
          />
          <div className="yr-hero-spacer" style={{ position: "relative", flex: 1, height: 600 }} />
          <div className="yr-hero-right" style={{ paddingLeft: 0, flex: 1 }}>
            <div className="yr-subtitle">{d.profile.major}</div>
            <h1 className="yr-name">{d.profile.name}</h1>
            <div className="yr-rule" />
            <p className="yr-bio">{d.profile.bio}</p>
            <div className="yr-meta">
              {d.profile.studentId && <span className="yr-meta-item"><svg className="yr-meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>MSSV: {d.profile.studentId}</span>}
              {d.profile.course && <span className="yr-meta-item"><svg className="yr-meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>{d.profile.course}</span>}
              {d.profile.location && <span className="yr-meta-item"><svg className="yr-meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>{d.profile.location}</span>}
              {d.profile.email && <span className="yr-meta-item"><svg className="yr-meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>{d.profile.email}</span>}
            </div>
            <div className="yr-skills">
              {d.skills.slice(0, 8).map((s) => (<span key={s} className="yr-skill">{s}</span>))}
            </div>
          </div>
        </section>

        {/* VISION ZOOM */}
        <div ref={vwRef} className="vz-wrapper" style={{ height: `calc(100vh + ${MAX_SCROLL}px)` }}>
          <div ref={vsRef} className="vz-sticky" id="vz">
            {/* progress */}
            <div className="vz-progress"><div ref={vpRef} className="vz-progress-bar" /></div>

            {/* dim overlay */}
            <div ref={vdRef} className="vz-dim" />

            {/* grid */}
            <div ref={vgRef} className="vz-grid">
              {cards.map((card, i) => (
                <div
                  key={card.id}
                  ref={(el) => { gcRefs.current[i] = el; }}
                  className={`vz-grid-card ${gridLayouts[i]}`}
                >
                  <div className="vz-card-bg" />
                  <div className="vz-card-num">0{card.id+1}</div>
                  <div className="vz-card-tag">{card.tag}</div>
                  <div className="vz-card-title">{card.title}</div>
                  <div className="vz-card-sub">{card.sub}</div>
                </div>
              ))}
            </div>

            {/* zoom overlays */}
            <div className="vz-zoom-wrap">
              {cards.map((card, i) => (
                <div key={card.id} ref={(el) => { zcRefs.current[i] = el; }} className="vz-zoom-card">
                  <div className="vz-vp-lock">
                    <div className="vz-content-scroll">
                      <div className="vz-ctag">{card.tag}</div>
                      <div className="vz-ctitle">{card.tag === "Giới thiệu" ? d.profile.name : card.title}</div>

                      {i === 0 && (
                        <>
                          <p className="vz-cdesc">{d.profile.bio}</p>
                          <div className="vz-cstats">
                            {d.profile.studentId && <div><div className="vz-cstat-val">{d.profile.studentId}</div><div className="vz-cstat-lbl">MSSV</div></div>}
                            {d.profile.course && <div><div className="vz-cstat-val">{d.profile.course}</div><div className="vz-cstat-lbl">Khóa</div></div>}
                            {d.profile.location && <div><div className="vz-cstat-val">{d.profile.location}</div><div className="vz-cstat-lbl">Địa điểm</div></div>}
                          </div>
                          <div style={{ fontSize:'.875rem', color:'#9B1E21', fontWeight:600 }}>{d.profile.major} &middot; {d.profile.title}</div>
                        </>
                      )}

                      {i === 1 && (
                        <>
                          <p className="vz-cdesc">Những công cụ và kỹ năng tích lũy được trong quá trình học tập và làm việc.</p>
                          <div className="vz-cskills">
                            {d.skills.map((s) => (<span key={s} className="vz-cskill">{s}</span>))}
                          </div>
                        </>
                      )}

                      {i === 2 && (
                        <>
                          <p className="vz-cdesc">Các đề tài nghiên cứu đã và đang thực hiện.</p>
                          {d.research.length > 0 ? (
                            <div className="vz-citems">
                              {d.research.map((r, j) => (
                                <div key={j} className="vz-citem">
                                  <div className="vz-citem-title">{r.title}</div>
                                  <div className="vz-citem-desc">{r.description}</div>
                                  <div className="vz-citem-meta">{r.date}{r.tags?.length ? ` · ${r.tags.join(', ')}` : ''}</div>
                                </div>
                              ))}
                            </div>
                          ) : <p className="vz-cdesc">Chưa có đề tài nghiên cứu.</p>}
                        </>
                      )}

                      {i === 3 && (
                        <>
                          <p className="vz-cdesc">Thành tích nổi bật và kinh nghiệm thực tế.</p>
                          {d.activities.length > 0 && (
                            <div className="vz-citems">
                              {d.activities.map((a, j) => (
                                <div key={j} className="vz-citem">
                                  <div className="vz-citem-title">{a.title}</div>
                                  {a.role && <div style={{fontSize:'.75rem',color:'#9B1E21',fontWeight:600,marginBottom:4}}>{a.role}</div>}
                                  <div className="vz-citem-desc">{a.description}</div>
                                  {a.date && <div className="vz-citem-meta">{a.date}</div>}
                                </div>
                              ))}
                            </div>
                          )}
                          {d.experience.length > 0 && (
                            <div className="vz-citems">
                              <div style={{fontSize:'0.875rem',fontWeight:600,color:'#1a1a1a',marginBottom:'.25rem'}}>Kinh nghiệm làm việc</div>
                              {d.experience.map((exp, j) => (
                                <div key={j} className="vz-citem">
                                  <div className="vz-citem-title">{exp.position}</div>
                                  <div className="vz-citem-desc">{exp.company} · {exp.duration}</div>
                                  <div className="vz-citem-meta">{exp.description}</div>
                                </div>
                              ))}
                            </div>
                          )}
                        </>
                      )}

                      {i === 4 && (
                        <>
                          <p className="vz-cdesc">Hãy kết nối và cùng nhau tạo nên những điều tuyệt vời.</p>
                          {d.profile.email && <div style={{fontSize:'1.05rem',color:'#1a1a1a',fontWeight:500}}>{d.profile.email}</div>}
                          {d.profile.phone && <div style={{fontSize:'.875rem',color:'rgba(0,0,0,.45)'}}>{d.profile.phone}</div>}
                          <div className="vz-csocial">
                            {d.social.instagram && <a href={d.social.instagram} target="_blank" rel="noopener noreferrer" className="vz-csocial-link">IG</a>}
                            {d.social.tiktok && <a href={d.social.tiktok} target="_blank" rel="noopener noreferrer" className="vz-csocial-link">TT</a>}
                            {d.social.youtube && <a href={d.social.youtube} target="_blank" rel="noopener noreferrer" className="vz-csocial-link">YT</a>}
                            {d.social.linkedin && <a href={d.social.linkedin} target="_blank" rel="noopener noreferrer" className="vz-csocial-link">in</a>}
                            {d.social.twitter && <a href={d.social.twitter} target="_blank" rel="noopener noreferrer" className="vz-csocial-link">X</a>}
                          </div>
                          <div style={{marginTop:'1.5rem',fontSize:'.8125rem',color:'rgba(0,0,0,.25)'}}>&copy; {new Date().getFullYear()} {d.profile.name}</div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* nav dots */}
            <div className="vz-dots">
              {cards.map((_, i) => (
                <div key={i} className={`vz-dot ${i === vzIdx ? 'active' : ''}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
