"use client";

import { useRef, useEffect, useCallback, useState } from "react";
import { ITModernData, defaultData } from "./types";
import { PortfolioProps } from "@/types";

const CARD_FILLS = [
  "#000000",
  "#111111",
  "#1a1a1a",
  "#0a0a0a",
  "#141414",
];

const ACCENT = "#000000";
const SCROLL_PER_CARD = 1600;

function clamp(val: number, min: number, max: number) {
  return Math.max(min, Math.min(max, val));
}
function lerp(a: number, b: number, t: number) {
  return a + (b - a) * clamp(t, 0, 1);
}
function ease(t: number) {
  return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
}

export function Portfolio({ data }: PortfolioProps) {
  const themeData: ITModernData = {
    profile: { ...defaultData.profile, ...(data?.profile || {}) },
    social: { ...defaultData.social, ...(data?.social || {}) },
    skills: data?.skills ?? defaultData.skills,
    experience: data?.experience ?? defaultData.experience,
    education: data?.education ?? defaultData.education,
    projects: data?.projects ?? defaultData.projects,
  };

  const projects = themeData.projects.slice(0, 5);
  const totalCards = projects.length;
  const maxScroll = SCROLL_PER_CARD * totalCards;

  const containerRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const gridCardsRef = useRef<HTMLDivElement[]>([]);
  const zoomCardsRef = useRef<HTMLDivElement[]>([]);
  const contentRefs = useRef<HTMLDivElement[]>([]);

  const smoothedRef = useRef(0);
  const targetRef = useRef(0);
  const isAnimatingRef = useRef(false);
  const cardOffsetsRef = useRef<{ cx: number; cy: number }[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);

  const renderLoop = useCallback(
    (sY: number) => {
      const wrapper = wrapperRef.current;
      const sticky = stickyRef.current;
      const grid = gridRef.current;
      const overlay = overlayRef.current;
      const progress = progressBarRef.current;
      if (!wrapper || !sticky || !grid || !overlay || !progress) return;

      const scrollY = sY - wrapper.offsetTop;

      if (scrollY < 0 || scrollY > maxScroll + window.innerHeight) {
        overlay.style.opacity = "0";
        grid.style.transform = "none";
        zoomCardsRef.current.forEach((zc) => {
          if (zc) {
            zc.style.display = "none";
            const c = contentRefs.current[zoomCardsRef.current.indexOf(zc)];
            if (c) c.style.opacity = "0";
            const t = zc.querySelector(".iz-zc-transition") as HTMLElement;
            if (t) t.style.opacity = "0";
          }
        });
        gridCardsRef.current.forEach((gc) => {
          if (gc) gc.style.opacity = "1";
        });
        return;
      }

      const clampedScroll = clamp(scrollY, 0, maxScroll - 1);
      const activeIndex = Math.floor(clampedScroll / SCROLL_PER_CARD);
      const localScroll = clampedScroll % SCROLL_PER_CARD;
      const t = localScroll / SCROLL_PER_CARD;

      progress.style.width = `${(clampedScroll / maxScroll) * 100}%`;
      setActiveIdx(activeIndex);

      let zoomProgress = 0;
      let scrollProgress = 0;

      if (t < 0.25) {
        zoomProgress = t / 0.25;
        scrollProgress = 0;
      } else if (t < 0.75) {
        zoomProgress = 1;
        scrollProgress = (t - 0.25) / 0.5;
      } else {
        zoomProgress = 1 - (t - 0.75) / 0.25;
        scrollProgress = 1;
      }

      const easedZoom = ease(zoomProgress);
      overlay.style.opacity = `${clamp(easedZoom * 0.6, 0, 0.6)}`;

      const offsets = cardOffsetsRef.current;
      if (offsets.length > 0 && offsets[activeIndex]) {
        const o = offsets[activeIndex];
        const s = lerp(1, 2.5, easedZoom);
        const tx = lerp(0, -o.cx, easedZoom);
        const ty = lerp(0, -o.cy, easedZoom);
        grid.style.transform = `scale(${s}) translate(${tx}px, ${ty}px)`;
      }

      const stickyRect = sticky.getBoundingClientRect();

      zoomCardsRef.current.forEach((zc, i) => {
        const gc = gridCardsRef.current[i];
        const longContent = contentRefs.current[i];
        if (!zc || !gc || !longContent) return;

        if (i === activeIndex && zoomProgress > 0) {
          zc.style.display = "block";
          const gcRect = gc.getBoundingClientRect();
          const src = {
            top: gcRect.top - stickyRect.top,
            left: gcRect.left - stickyRect.left,
            width: gcRect.width,
            height: gcRect.height,
          };

          const curTop = lerp(src.top, 0, easedZoom);
          const curLeft = lerp(src.left, 0, easedZoom);
          const curWidth = lerp(src.width, window.innerWidth, easedZoom);
          const curHeight = lerp(src.height, window.innerHeight, easedZoom);

          zc.style.top = `${curTop}px`;
          zc.style.left = `${curLeft}px`;
          zc.style.width = `${curWidth}px`;
          zc.style.height = `${curHeight}px`;
          zc.style.borderRadius = `${lerp(12, 0, easedZoom)}px`;

          const lock = zc.querySelector(".zc-viewport-lock") as HTMLElement;
          if (lock) {
            lock.style.top = `${-curTop}px`;
            lock.style.left = `${-curLeft}px`;
          }

          if (zoomProgress >= 1) {
            longContent.style.opacity = "1";
            longContent.style.pointerEvents = "auto";
          } else {
            longContent.style.opacity = "0";
            longContent.style.pointerEvents = "none";
          }

          const transLayer = zc.querySelector(".iz-zc-transition") as HTMLElement;
          if (transLayer) {
            if (zoomProgress >= 1) {
              transLayer.style.opacity = "0";
            } else {
              transLayer.style.opacity = `${clamp(easedZoom, 0.3, 1)}`;
            }
          }

          const maxScrollable = longContent.scrollHeight - window.innerHeight;
          if (maxScrollable > 0) {
            longContent.style.transform = `translateY(${-scrollProgress * maxScrollable}px)`;
          } else {
            longContent.style.transform = "translateY(0px)";
          }

          gc.style.opacity = "0";
          gridCardsRef.current.forEach((card, idx) => {
            if (card && idx !== activeIndex) {
              card.style.opacity = `${lerp(1, 0.15, easedZoom)}`;
            }
          });
        } else {
          zc.style.display = "none";
          longContent.style.opacity = "0";
          longContent.style.pointerEvents = "none";
          const transLayer = zc.querySelector(".iz-zc-transition") as HTMLElement;
          if (transLayer) transLayer.style.opacity = "0";
          if (i !== activeIndex && gc) {
            gc.style.opacity = `${lerp(1, 0.15, easedZoom)}`;
          }
        }
      });
    },
    [maxScroll, totalCards]
  );

  const animationLoop = useCallback(() => {
    if (!isAnimatingRef.current) return;
    const diff = targetRef.current - smoothedRef.current;
    smoothedRef.current += diff * 0.07;
    if (Math.abs(diff) < 0.05) {
      smoothedRef.current = targetRef.current;
      isAnimatingRef.current = false;
    } else {
      requestAnimationFrame(animationLoop);
    }
    renderLoop(smoothedRef.current);
  }, [renderLoop]);

  const calculateMetrics = useCallback(() => {
    const grid = gridRef.current;
    if (!grid) return;
    grid.style.transform = "none";
    const gridRect = grid.getBoundingClientRect();
    const gcx = gridRect.left + gridRect.width / 2;
    const gcy = gridRect.top + gridRect.height / 2;
    cardOffsetsRef.current = gridCardsRef.current.map((card) => {
      if (!card) return { cx: 0, cy: 0 };
      const rect = card.getBoundingClientRect();
      return {
        cx: rect.left + rect.width / 2 - gcx,
        cy: rect.top + rect.height / 2 - gcy,
      };
    });
    renderLoop(smoothedRef.current);
  }, [renderLoop]);

  useEffect(() => {
    calculateMetrics();
    window.addEventListener("resize", calculateMetrics);
    return () => window.removeEventListener("resize", calculateMetrics);
  }, [calculateMetrics]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const onScroll = () => {
      targetRef.current = container.scrollTop;
      if (!isAnimatingRef.current) {
        isAnimatingRef.current = true;
        requestAnimationFrame(animationLoop);
      }
    };
    container.addEventListener("scroll", onScroll, { passive: true });
    return () => container.removeEventListener("scroll", onScroll);
  }, [animationLoop]);

  const setGridCardRef = (i: number) => (el: HTMLDivElement | null) => {
    gridCardsRef.current[i] = el!;
  };
  const setZoomCardRef = (i: number) => (el: HTMLDivElement | null) => {
    zoomCardsRef.current[i] = el!;
  };
  const setContentRef = (i: number) => (el: HTMLDivElement | null) => {
    contentRefs.current[i] = el!;
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap');

        .iz-scroll-container{height:100vh;width:100vw;overflow-y:scroll;overflow-x:hidden;position:relative;font-family:'Space Grotesk',system-ui,sans-serif;background:#fff}
        .iz-scroll-container *{box-sizing:border-box}

        .iz-hero{display:grid;grid-template-columns:5fr 6fr;min-height:100vh;padding:6vh 6%;gap:3rem;align-items:center;max-width:1140px;margin:0 auto}
        .iz-hero-avatar{width:180px;height:180px;background:#000;color:#fff;display:flex;align-items:center;justify-content:center;font-size:4.5rem;font-weight:700;letter-spacing:-2px;line-height:1;margin-bottom:2rem;opacity:0;transform:translateX(-40px);animation:izHeroSlideIn .7s cubic-bezier(.2,.8,.2,1) .1s forwards}
        @keyframes izHeroSlideIn{to{opacity:1;transform:translateX(0)}}
        .iz-hero-label{font-size:.75rem;font-weight:600;letter-spacing:.15em;text-transform:uppercase;color:#999;margin-bottom:.75rem;opacity:0;transform:translateY(12px);animation:izHeroFadeUp .5s cubic-bezier(.2,.8,.2,1) .3s forwards}
        .iz-hero-name{font-size:clamp(2.5rem,5vw,4.5rem);font-weight:700;line-height:1;letter-spacing:-.03em;color:#000}
        .iz-hero-name span{display:inline-block;opacity:0;transform:translateY(20px);animation:izFadeUp .5s cubic-bezier(.2,.8,.2,1) forwards}
        @keyframes izFadeUp{to{opacity:1;transform:translateY(0)}}
        @keyframes izHeroFadeUp{to{opacity:1;transform:translateY(0)}}
        .iz-hero-rule{width:0;height:1px;background:#000;margin:1.5rem 0;animation:izRuleGrow .6s cubic-bezier(.2,.8,.2,1) 1.2s forwards}
        @keyframes izRuleGrow{to{width:48px}}
        .iz-hero-bio{font-family:'Inter',system-ui,sans-serif;font-size:1rem;line-height:1.7;color:#555;max-width:480px;opacity:0;transform:translateY(16px);animation:izHeroFadeUp .5s cubic-bezier(.2,.8,.2,1) 1.4s forwards}
        .iz-hero-meta{display:flex;gap:2rem;margin-top:2rem;font-family:'Inter',system-ui,sans-serif;font-size:.8125rem;color:#888;letter-spacing:.02em}
        .iz-hero-meta span{display:flex;align-items:center;gap:.4rem;opacity:0;transform:translateY(10px);animation:izHeroFadeUp .4s cubic-bezier(.2,.8,.2,1) forwards}
        .iz-hero-meta span:nth-child(1){animation-delay:1.6s}
        .iz-hero-meta span:nth-child(2){animation-delay:1.7s}
        .iz-hero-meta span:nth-child(3){animation-delay:1.8s}
        .iz-hero-skills{display:flex;flex-wrap:wrap;gap:6px;margin-top:1.75rem}
        .iz-hero-skill{font-family:'Inter',system-ui,sans-serif;font-size:.6875rem;font-weight:500;letter-spacing:.04em;padding:5px 12px;border:1px solid #ddd;color:#333;background:transparent;transition:all .15s;opacity:0;transform:translateY(8px) scale(.95);animation:izSkillPop .35s cubic-bezier(.2,.8,.2,1) forwards}
        .iz-hero-skill:nth-child(1){animation-delay:1.9s}
        .iz-hero-skill:nth-child(2){animation-delay:1.97s}
        .iz-hero-skill:nth-child(3){animation-delay:2.04s}
        .iz-hero-skill:nth-child(4){animation-delay:2.11s}
        .iz-hero-skill:nth-child(5){animation-delay:2.18s}
        .iz-hero-skill:nth-child(6){animation-delay:2.25s}
        .iz-hero-skill:nth-child(7){animation-delay:2.32s}
        .iz-hero-skill:nth-child(8){animation-delay:2.39s}
        @keyframes izSkillPop{to{opacity:1;transform:translateY(0) scale(1)}}
        .iz-hero-skill:hover{border-color:#000;color:#000}

        .iz-works-wrapper{position:relative}
        .iz-works-sticky{position:sticky;top:0;height:100vh;width:100%;overflow:hidden;background:#fff;display:flex;align-items:center;justify-content:center}
        .iz-progress-bg{position:absolute;top:0;left:0;width:100%;height:1px;background:#e5e5e5;z-index:100}
        .iz-progress-fill{height:100%;width:0%;background:#000;transform-origin:left}
        .iz-overlay{position:absolute;inset:0;background:rgba(0,0,0,.6);opacity:0;z-index:5;pointer-events:none;will-change:opacity}

        .iz-grid{display:grid;grid-template-columns:1fr 1fr 1fr 1fr;grid-template-rows:1fr 1fr;gap:16px;width:88vw;height:80vh;max-width:1100px;max-height:680px;position:relative;z-index:10;transform-origin:center center;will-change:transform}
        .iz-gc{background:#fff;border:1px solid #e5e5e5;padding:20px 22px;display:flex;flex-direction:column;justify-content:flex-end;will-change:opacity;overflow:hidden;position:relative;transition:border-color .2s}
        .iz-gc::after{content:'';position:absolute;bottom:0;left:0;width:0;height:1px;background:#000;transition:width .3s ease}
        .iz-gc:hover::after{width:100%}
        .iz-gc-banner{flex:1;min-height:40px;margin-bottom:14px;position:relative;overflow:hidden}
        .iz-gc-banner-fill{width:100%;height:100%;transition:transform .4s ease}
        .iz-gc:hover .iz-gc-banner-fill{transform:scale(1.03)}
        .iz-gc-num{font-size:.6875rem;font-weight:600;letter-spacing:.08em;color:#999;margin-bottom:8px;font-family:'Inter',system-ui,sans-serif}
        .iz-gc-title{font-size:1.1rem;font-weight:600;letter-spacing:-.01em;color:#000}
        .iz-gc-sub{font-family:'Inter',system-ui,sans-serif;font-size:.75rem;color:#888;margin-top:6px}

        .iz-zc-wrap{position:absolute;inset:0;z-index:30;pointer-events:none}
        .iz-zc{position:absolute;background:#fff;overflow:hidden;display:none;will-change:top,left,width,height,border-radius}
        .iz-zc-lock{width:100vw;height:100vh;position:absolute;top:0;left:0;overflow:hidden}
        .iz-zc-transition{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:flex-end;padding:3rem 4rem;will-change:opacity;transition:opacity .3s cubic-bezier(.25,1,.5,1);pointer-events:none}
        .iz-zc-transition-bg{position:absolute;inset:0}
        .iz-zc-transition-num{font-family:'Inter',system-ui,sans-serif;font-size:.75rem;font-weight:600;letter-spacing:.12em;color:rgba(255,255,255,.45);margin-bottom:1rem;position:relative;z-index:1}
        .iz-zc-transition-title{font-size:clamp(2rem,4vw,3.5rem);font-weight:700;letter-spacing:-.03em;line-height:1.05;color:#fff;position:relative;z-index:1}
        .iz-zc-transition-sub{font-family:'Inter',system-ui,sans-serif;font-size:.875rem;color:rgba(255,255,255,.55);margin-top:.75rem;position:relative;z-index:1}
        .iz-zc-content{width:100vw;padding:10vh 12% 12vh 12%;box-sizing:border-box;display:flex;flex-direction:column;gap:2.5rem;will-change:transform,opacity;opacity:0;pointer-events:none;transition:opacity .35s cubic-bezier(.25,1,.5,1);font-family:'Space Grotesk',system-ui,sans-serif}
        .iz-zc-banner{width:100%;height:320px;margin:0}
        .iz-zc-tag{font-family:'Inter',system-ui,sans-serif;font-size:.6875rem;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#999}
        .iz-zc-title{font-size:clamp(2rem,4vw,3.5rem);font-weight:700;letter-spacing:-.03em;line-height:1.05;color:#000}
        .iz-zc-rule{width:40px;height:1px;background:#000;margin:0}
        .iz-zc-sec{font-size:1.125rem;font-weight:600;letter-spacing:-.01em;color:#000;margin-top:1.5rem}
        .iz-zc-text{font-family:'Inter',system-ui,sans-serif;font-size:.9375rem;line-height:1.8;color:#444}
        .iz-zc-specs{display:grid;grid-template-columns:repeat(3,1fr);gap:0;border-top:1px solid #000;border-bottom:1px solid #000;padding:1.5rem 0}
        .iz-spec-item{padding:0 1.5rem}
        .iz-spec-item:not(:last-child){border-right:1px solid #e5e5e4}
        .iz-spec-val{font-size:1.25rem;font-weight:700;letter-spacing:-.02em;color:#000}
        .iz-spec-lbl{font-family:'Inter',system-ui,sans-serif;font-size:.6875rem;color:#999;letter-spacing:.06em;text-transform:uppercase;margin-top:4px}
        .iz-zc-link{display:inline-flex;align-items:center;gap:8px;margin-top:.5rem;font-family:'Inter',system-ui,sans-serif;font-size:.8125rem;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:#000;text-decoration:none;transition:gap .2s;border-bottom:1px solid #000;padding-bottom:2px}
        .iz-zc-link:hover{gap:14px}

        .iz-nav-dots{position:absolute;bottom:2.5rem;left:50%;transform:translateX(-50%);display:flex;gap:10px;z-index:100}
        .iz-dot{width:6px;height:6px;border-radius:50%;background:#ddd;transition:all .25s}
        .iz-dot.active{background:#000;transform:scale(1.6)}

        .iz-footer{background:#000;color:#fff;padding:3rem 0}
        .iz-footer-inner{max-width:1140px;margin:0 auto;padding:0 6%;display:flex;justify-content:space-between;align-items:center}
        .iz-footer-left{font-size:.8125rem;color:#666;font-family:'Inter',system-ui,sans-serif}
        .iz-footer-links{display:flex;gap:1.5rem}
        .iz-footer-links a{font-family:'Inter',system-ui,sans-serif;font-size:.75rem;font-weight:500;letter-spacing:.06em;text-transform:uppercase;color:#888;text-decoration:none;transition:color .15s}
        .iz-footer-links a:hover{color:#fff}

        @media(max-width:900px){
          .iz-hero{grid-template-columns:1fr;text-align:left;padding:8vh 6%;gap:1.5rem}
          .iz-hero-avatar{width:100px;height:100px;font-size:2.5rem}
          .iz-hero-name{font-size:2.5rem}
          .iz-hero-meta{flex-wrap:wrap;gap:1rem}
          .iz-grid{grid-template-columns:1fr 1fr;grid-template-rows:repeat(3,1fr);gap:10px;width:92vw;height:auto;max-height:none}
          .iz-gc:last-child{grid-column:span 2}
          .iz-zc-content{padding:8vh 6% 10vh 6%}
          .iz-zc-banner{height:200px}
          .iz-zc-specs{grid-template-columns:1fr;gap:1rem}
          .iz-spec-item{padding:.75rem 0;border-right:none!important;border-bottom:1px solid #e5e5e5}
          .iz-spec-item:last-child{border-bottom:none}
          .iz-footer-inner{flex-direction:column;gap:1rem;text-align:center}
        }
        @media(max-width:500px){
          .iz-grid{grid-template-columns:1fr;grid-template-rows:repeat(5,1fr)}
          .iz-gc:last-child{grid-column:span 1}
        }
      `}</style>

      <div ref={containerRef} className="iz-scroll-container">
        <section className="iz-hero">
          <div>
            <div className="iz-hero-avatar">
              {themeData.profile.name.charAt(0)}
            </div>
          </div>
          <div>
            <div className="iz-hero-label">{themeData.profile.title}</div>
            <HeroName name={themeData.profile.name} />
            <div className="iz-hero-rule" />
            <p className="iz-hero-bio">{themeData.profile.bio}</p>
            <div className="iz-hero-meta">
              <span>{themeData.profile.email}</span>
              <span>{themeData.profile.location}</span>
              {themeData.profile.phone && <span>{themeData.profile.phone}</span>}
            </div>
            <div className="iz-hero-skills">
              {themeData.skills.slice(0, 8).map((s) => (
                <span key={s} className="iz-hero-skill">{s}</span>
              ))}
            </div>
          </div>
        </section>

        <section
          ref={wrapperRef}
          className="iz-works-wrapper"
          style={{ height: `calc(100vh + ${totalCards * SCROLL_PER_CARD}px)` }}
        >
          <div ref={stickyRef} className="iz-works-sticky">
            <div className="iz-progress-bg">
              <div ref={progressBarRef} className="iz-progress-fill" />
            </div>
            <div ref={overlayRef} className="iz-overlay" />

            <div ref={gridRef} className="iz-grid">
              {projects.map((proj, i) => (
                <div
                  key={i}
                  ref={setGridCardRef(i)}
                  className="iz-gc"
                  style={getGridPlacement(i)}
                >
                  <div className="iz-gc-banner">
                    <div
                      className="iz-gc-banner-fill"
                      style={{ background: CARD_FILLS[i % CARD_FILLS.length] }}
                    />
                  </div>
                  <div className="iz-gc-num">{String(i + 1).padStart(2, "0")}</div>
                  <div className="iz-gc-title">{proj.name}</div>
                  <div className="iz-gc-sub">{proj.technologies.slice(0, 3).join(" / ")}</div>
                </div>
              ))}
            </div>

            <div className="iz-zc-wrap">
              {projects.map((proj, i) => (
                <div
                  key={i}
                  ref={setZoomCardRef(i)}
                  className="iz-zc"
                >
                  <div className="iz-zc-transition" data-idx={i}>
                    <div
                      className="iz-zc-transition-bg"
                      style={{ background: CARD_FILLS[i % CARD_FILLS.length] }}
                    />
                    <div className="iz-zc-transition-num">{String(i + 1).padStart(2, "0")}</div>
                    <div className="iz-zc-transition-title">{proj.name}</div>
                    <div className="iz-zc-transition-sub">{proj.technologies.slice(0, 3).join(" / ")}</div>
                  </div>
                  <div className="iz-zc-lock">
                    <div ref={setContentRef(i)} className="iz-zc-content">
                      <span className="iz-zc-tag">
                        {proj.technologies.slice(0, 3).join(" / ")}
                      </span>
                      <h1 className="iz-zc-title">{proj.name}</h1>
                      <div className="iz-zc-rule" />
                      <div
                        className="iz-zc-banner"
                        style={{ background: CARD_FILLS[i % CARD_FILLS.length] }}
                      />
                      <h2 className="iz-zc-sec">Challenge & Problem</h2>
                      <p className="iz-zc-text">{proj.detailChallenge || proj.description}</p>
                      <div className="iz-zc-specs">
                        <div className="iz-spec-item">
                          <div className="iz-spec-val">{proj.client || "—"}</div>
                          <div className="iz-spec-lbl">Client</div>
                        </div>
                        <div className="iz-spec-item">
                          <div className="iz-spec-val">{proj.role || "—"}</div>
                          <div className="iz-spec-lbl">Role</div>
                        </div>
                        <div className="iz-spec-item">
                          <div className="iz-spec-val">{proj.duration || "—"}</div>
                          <div className="iz-spec-lbl">Duration</div>
                        </div>
                      </div>
                      <h2 className="iz-zc-sec">Technical Strategy</h2>
                      <p className="iz-zc-text">
                        {proj.detailStrategy || "Details coming soon."}
                      </p>
                      <h2 className="iz-zc-sec">Results & Impact</h2>
                      <p className="iz-zc-text">
                        {proj.detailResults || "Details coming soon."}
                      </p>
                      {proj.link && (
                        <a
                          href={proj.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="iz-zc-link"
                        >
                          View Project <span aria-hidden="true">&rarr;</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="iz-nav-dots">
              {projects.map((_, i) => (
                <div
                  key={i}
                  className={`iz-dot${i === activeIdx ? " active" : ""}`}
                />
              ))}
            </div>
          </div>
        </section>

        <footer className="iz-footer">
          <div className="iz-footer-inner">
            <div className="iz-footer-left">
              &copy; {new Date().getFullYear()} {themeData.profile.name}
            </div>
            <div className="iz-footer-links">
              {themeData.social.github && (
                <a href={themeData.social.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              )}
              {themeData.social.linkedin && (
                <a href={themeData.social.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              )}
              {themeData.social.twitter && (
                <a href={themeData.social.twitter} target="_blank" rel="noopener noreferrer">
                  Twitter
                </a>
              )}
              {themeData.social.website && (
                <a href={themeData.social.website} target="_blank" rel="noopener noreferrer">
                  Website
                </a>
              )}
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}

function HeroName({ name }: { name: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.innerHTML = "";
    name.split("").forEach((ch, i) => {
      const span = document.createElement("span");
      span.textContent = ch === " " ? "\u00A0" : ch;
      span.style.animationDelay = `${0.5 + i * 0.04}s`;
      el.appendChild(span);
    });
  }, [name]);
  return <h1 ref={ref} className="iz-hero-name" />;
}

function getGridPlacement(i: number): React.CSSProperties {
  const placements: React.CSSProperties[] = [
    { gridColumn: "1 / 2", gridRow: "1 / 3" },
    { gridColumn: "2 / 3", gridRow: "1 / 2" },
    { gridColumn: "3 / 4", gridRow: "1 / 2" },
    { gridColumn: "2 / 4", gridRow: "2 / 3" },
    { gridColumn: "4 / 5", gridRow: "1 / 3" },
  ];
  return placements[i] || {};
}
