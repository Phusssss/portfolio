"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { PortfolioProps } from "@/types";
import whoAmIBg from "./assets/whoami-background.png";
import { PaperCollageData, defaultData } from "./types";
import { HeroSection, WhoAmISection, SkillsSection, ProjectSection } from "./components";

export function Portfolio({ data }: PortfolioProps) {
  const d: PaperCollageData = {
    ...defaultData,
    profile: { ...defaultData.profile, ...(data?.profile || {}) },
    social: { ...defaultData.social, ...(data?.social || {}) },
    heroImages: { ...defaultData.heroImages, ...(data?.heroImages || {}) },
    skills: data?.skills ?? defaultData.skills,
    research: data?.research ?? defaultData.research,
    activities: data?.activities ?? defaultData.activities,
    experience: data?.experience ?? defaultData.experience,
    education: data?.education ?? defaultData.education,
    whoAmI: { ...defaultData.whoAmI, ...(data?.whoAmI || {}) },
  };

  const sections = [
    { id: "skills", label: "02 SKILLS", title: "Tools and strengths", description: "A compact overview of what lives inside this scrapbook." },
  ];

  const heroRef = useRef<HTMLElement | null>(null);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const visibleRef = useRef<Set<number>>(new Set());
  const decoRef = useRef<HTMLImageElement | null>(null);

  const activeHandle = `@${d.profile.name.toLowerCase().replace(/\s+/g, "").toUpperCase().slice(0, 16) || "REALLYGREATSITE"}`;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = Number((entry.target as HTMLElement).dataset.section);
          if (entry.isIntersecting) {
            visibleRef.current.add(idx);
          } else {
            visibleRef.current.delete(idx);
          }
          entry.target.classList.toggle("visible", entry.isIntersecting);
        });
      },
      { threshold: 0.18 }
    );

    sectionRefs.current.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    sectionRefs.current.forEach((el) => {
      if (!el) return;
      const idx = Number(el.dataset.section);
      el.classList.toggle("visible", visibleRef.current.has(idx));
    });
  }, []);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    let raf = 0;
    const onMove = (event: PointerEvent) => {
      const rect = hero.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        hero.style.setProperty("--pc-x", `${px * 18}px`);
        hero.style.setProperty("--pc-y", `${py * 18}px`);
      });
    };

    const onLeave = () => {
      hero.style.setProperty("--pc-x", "0px");
      hero.style.setProperty("--pc-y", "0px");
    };

    hero.addEventListener("pointermove", onMove);
    hero.addEventListener("pointerleave", onLeave);

    return () => {
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const deco = decoRef.current;
    const content = sectionRefs.current[2];
    if (!deco || !content) return;

    let raf = 0;
    let ticking = false;

    const onScroll = () => {
      if (!ticking) {
        raf = requestAnimationFrame(() => {
          const rect = content.getBoundingClientRect();
          const viewH = window.innerHeight;
          const progress = Math.max(0, Math.min(1, 1 - rect.top / viewH));
          deco.style.setProperty("--pc-deco-x", `${progress * 20}px`);
          deco.style.setProperty("--pc-deco-y", `${progress * -20}px`);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Permanent+Marker&family=Cormorant+Garamond:wght@500;600;700&family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Karla:wght@400&family=JetBrains+Mono:wght@500&display=swap');

        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { margin: 0; }
        .pc-page {
          min-height: 100vh;
          overflow-x: hidden;
          color: #271a12;
          background:
            radial-gradient(circle at 20% 18%, rgba(255,255,255,.62), transparent 16%),
            radial-gradient(circle at 82% 16%, rgba(194, 166, 115, .16), transparent 18%),
            radial-gradient(circle at 50% 74%, rgba(175, 125, 93, .1), transparent 22%),
            radial-gradient(circle at 12% 72%, rgba(138, 101, 64, .07), transparent 18%),
            radial-gradient(circle at 88% 78%, rgba(110, 79, 46, .06), transparent 20%),
            linear-gradient(180deg, #f6efe1 0%, #efe2cd 100%);
          font-family: 'Inter', system-ui, sans-serif;
          position: relative;
        }

        .pc-page::before {
          content: '';
          position: fixed;
          inset: 0;
          pointer-events: none;
          background:
            radial-gradient(ellipse at 18% 16%, rgba(255, 255, 255, .55) 0%, transparent 32%),
            radial-gradient(ellipse at 52% 62%, rgba(181, 145, 94, .12) 0%, transparent 26%),
            linear-gradient(160deg, transparent 42%, rgba(110, 79, 46, .04) 44%, transparent 46%),
            repeating-linear-gradient(14deg, rgba(77, 55, 28, .025) 0 1px, transparent 1px 60px);
          opacity: .7;
          mix-blend-mode: multiply;
          will-change: transform;
        }

        .pc-nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 50;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.25rem 2rem;
          pointer-events: none;
        }

        .pc-brand,
        .pc-nav-links a,
        .pc-mini-label,
        .pc-section-label,
        .pc-footer-note,
        .pc-stat-label,
        .pc-chip,
        .pc-timeline-meta,
        .pc-contact-value,
        .pc-contact-label {
          text-transform: uppercase;
          letter-spacing: .12em;
          font-size: .68rem;
          font-weight: 700;
        }

        .pc-brand { color: #d3121b; pointer-events: auto; }
        .pc-nav-links { display: flex; gap: 1rem; pointer-events: auto; }
        .pc-nav-links a { color: rgba(39, 26, 18, .55); text-decoration: none; }
        .pc-nav-links a:hover { color: #d3121b; }
        .pc-shell { width: 100%; max-width: none; margin: 0; }

        .pc-hero {
          position: relative;
          min-height: 100vh;
          display: grid;
          place-items: center;
          padding: 6.5rem 4vw 4rem;
          overflow: hidden;
          isolation: isolate;
        }

        .pc-hero::before {
          content: '';
          position: absolute;
          inset: 2.5rem 1.25rem 1.25rem;
          border-radius: 24px;
          background:
            linear-gradient(180deg, rgba(255,255,255,.42), rgba(255,255,255,.08)),
            radial-gradient(circle at 18% 28%, rgba(181, 128, 80, .18), transparent 18%),
            radial-gradient(circle at 82% 62%, rgba(172, 120, 74, .16), transparent 16%),
            radial-gradient(circle at 48% 42%, rgba(134, 104, 70, .1), transparent 26%),
            radial-gradient(circle at 64% 20%, rgba(243, 228, 192, .68), transparent 12%),
            radial-gradient(ellipse at 20% 12%, rgba(110, 79, 46, .08) 0%, transparent 22%),
            radial-gradient(ellipse at 76% 76%, rgba(110, 79, 46, .07) 0%, transparent 24%);
          box-shadow:
            inset 0 0 0 1px rgba(85, 57, 31, .05),
            0 18px 50px rgba(91, 66, 38, .08);
          z-index: -2;
        }

        .pc-hero::after {
          content: 'scrapbook notes';
          position: absolute;
          inset: auto auto 9% 8%;
          color: rgba(24, 61, 122, .08);
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2rem, 6vw, 4rem);
          font-weight: 600;
          letter-spacing: .2em;
          transform: rotate(-8deg);
          z-index: -1;
          pointer-events: none;
        }

        .pc-hero-inner {
          position: relative;
          width: 100%;
          min-height: min(820px, calc(100vh - 10rem));
          display: grid;
          place-items: center;
        }

        .pc-handle {
          position: absolute;
          top: 2rem;
          right: 2.5rem;
          color: #d3121b;
          font-size: 1rem;
          font-weight: 500;
          letter-spacing: .02em;
        }

        .pc-title {
          position: absolute;
          inset: 31.5% 5% auto;
          text-align: center;
          font-family: 'Permanent Marker', cursive;
          font-size: clamp(8rem, 23vw, 18rem);
          line-height: .85;
          color: #d3121b;
          letter-spacing: .02em;
          transform: rotate(-2.8deg) translate3d(var(--pc-x, 0px), var(--pc-y, 0px), 0);
          text-shadow:
            0 1px 0 rgba(255,255,255,.25),
            0 10px 24px rgba(120, 10, 17, .14);
          user-select: none;
          z-index: 1;
          mix-blend-mode: multiply;
        }

        .pc-title-letter {
          display: inline-block;
          opacity: 0;
          transform: translate(var(--pc-lx,0px),var(--pc-ly,0px)) rotate(var(--pc-lr,0deg)) scaleX(.96);
          filter: blur(3px);
          transition: opacity .7s cubic-bezier(.2,.8,.2,1), transform .7s cubic-bezier(.2,.8,.2,1), filter .7s cubic-bezier(.2,.8,.2,1);
          will-change: transform, opacity;
        }

        .pc-hero.visible .pc-title-letter {
          opacity: 1;
          transform: translate(0,0) rotate(0deg) scaleX(.98);
          filter: blur(0);
        }

        .pc-hero-avatar {
          position: relative;
          transform: translateY(80px) scale(.92);
          opacity: 0;
          transition: opacity .7s cubic-bezier(.2,.8,.2,1), transform .8s cubic-bezier(.25,.1,.25,1);
          will-change: transform, opacity;
        }

        .pc-hero.visible .pc-hero-avatar {
          opacity: 1;
          transform: translateY(0) scale(1);
        }

        .pc-center-note {
          position: absolute;
          left: 50%;
          bottom: -10%;
          width: min(680px, 68vw);
          min-width: 250px;
          height: clamp(420px, 56vw, 700px);
          display: flex;
          align-items: center;
          justify-content: center;
          transform: translateX(-50%) rotate(-1.5deg) translate3d(calc(var(--pc-x, 0px) * .6), calc(var(--pc-y, 0px) * .6), 0);
          background: transparent;
          box-shadow: none;
          overflow: visible;
          z-index: 4;
        }

        .pc-center-note::before { content: none; }

        .pc-cutout {
          position: relative;
          width: 100%;
          height: 100%;
          border-radius: 0;
          background: transparent;
          box-shadow: none;
          overflow: visible;
        }

        .pc-cutout::before { content: none; }

        .pc-cutout img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 18%;
          filter: drop-shadow(0 0 0 1px #fff) drop-shadow(0 16px 18px rgba(76, 42, 18, .14));
          opacity: 1;
          will-change: filter;
        }

        .pc-polaroid {
          position: absolute;
          width: min(230px, 20vw);
          background: #f8f4eb;
          border: 1px solid rgba(84, 56, 30, .08);
          box-shadow: 0 18px 30px rgba(63, 39, 16, .14), 0 2px 0 rgba(255,255,255,.45) inset;
          padding: 16px 16px 22px;
          border-radius: 2px;
          transform: rotate(var(--pc-rotate));
          z-index: 3;
          animation: pc-float 6.5s ease-in-out infinite;
          will-change: transform;
        }

        .pc-polaroid::before,
        .pc-polaroid::after {
          content: '';
          position: absolute;
          width: 84px;
          height: 20px;
          background: rgba(232, 212, 163, .84);
          box-shadow: inset 0 0 0 1px rgba(130, 104, 51, .06);
          opacity: .92;
        }

        .pc-polaroid::before { top: -12px; left: 18px; transform: rotate(16deg); }
        .pc-polaroid::after { bottom: -16px; right: 20px; transform: rotate(-8deg); width: 118px; }

        .pc-polaroid-frame {
          width: 100%;
          aspect-ratio: 1 / 1;
          background: linear-gradient(180deg, #fff, #f3eee5);
          overflow: hidden;
          box-shadow: inset 0 0 0 1px rgba(0,0,0,.04);
        }

        .pc-polaroid-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          filter: saturate(.86) contrast(1.02);
        }

        .pc-polaroid-caption { margin-top: .85rem; text-align: center; }

        .pc-polaroid-title {
          font-size: .72rem;
          font-weight: 800;
          letter-spacing: .18em;
          text-transform: uppercase;
          color: #d3121b;
        }

        .pc-polaroid-subtitle {
          margin-top: .35rem;
          color: rgba(39, 26, 18, .56);
          font-size: .72rem;
          font-weight: 600;
        }

        .pc-polaroid-left { left: 2.8%; top: 11.8%; transform-origin: center center; }
        .pc-polaroid-right { right: 3%; top: 48.5%; }

        .pc-mini-label {
          position: absolute;
          left: 6.4%;
          bottom: 10.1%;
          color: #d3121b;
          font-weight: 600;
          font-size: .82rem;
          letter-spacing: .06em;
          z-index: 4;
        }

        .pc-mini-badge {
          position: absolute;
          right: 6.8%;
          bottom: 18%;
          color: rgba(39, 26, 18, .28);
          font-size: .72rem;
          font-weight: 700;
          letter-spacing: .24em;
          text-transform: uppercase;
          z-index: 4;
          transform: rotate(-4deg);
        }

        .pc-social-strip {
          position: absolute;
          left: 6.4%;
          bottom: 6.2%;
          display: flex;
          align-items: center;
          gap: .65rem;
          z-index: 4;
        }

        .pc-social-pill {
          width: 42px;
          height: 42px;
          border-radius: 14px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: rgba(255, 248, 238, .78);
          border: 1px solid rgba(211, 18, 27, .12);
          color: #d3121b;
          box-shadow: 0 10px 18px rgba(80, 45, 18, .08);
          text-decoration: none;
          transition: transform .2s ease, box-shadow .2s ease, background .2s ease;
        }

        .pc-social-pill svg { width: 18px; height: 18px; }

        .pc-social-pill:hover {
          transform: translateY(-2px) rotate(-2deg);
          background: rgba(255, 255, 255, .92);
          box-shadow: 0 14px 22px rgba(80, 45, 18, .1);
        }

        .pc-media-sticker {
          position: absolute;
          width: 58px;
          height: 58px;
          border-radius: 18px;
          background: rgba(255, 248, 238, .82);
          border: 1px solid rgba(211, 18, 27, .12);
          color: #d3121b;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 12px 20px rgba(80, 45, 18, .08);
          z-index: 4;
        }

        .pc-media-sticker svg { width: 24px; height: 24px; }

        .pc-media-camera { left: 4.5%; top: 28%; transform: rotate(-12deg); }
        .pc-media-video { right: 11%; top: 26%; transform: rotate(8deg); }
        .pc-media-mic { right: 7%; bottom: 33%; transform: rotate(-7deg); }
        .pc-media-megaphone { left: 10%; bottom: 28%; transform: rotate(10deg); }
        .pc-media-broadcast { right: 21%; top: 13%; transform: rotate(6deg); }
        .pc-media-calendar { left: 18%; top: 16%; transform: rotate(-6deg); }

        .pc-tape {
          position: absolute;
          width: 88px;
          height: 22px;
          background:
            linear-gradient(180deg, rgba(244, 227, 182, .95), rgba(219, 197, 146, .88)),
            repeating-linear-gradient(90deg, rgba(132, 105, 58, .06) 0 1px, transparent 1px 8px);
          opacity: .96;
          box-shadow: 0 1px 0 rgba(255,255,255,.45) inset;
          clip-path: polygon(4% 14%, 95% 4%, 100% 82%, 6% 100%, 0% 26%);
        }

        .pc-polaroid-tape-top { top: -16px; left: 28px; transform: rotate(12deg); }
        .pc-polaroid-tape-bottom { bottom: -14px; left: 52px; transform: rotate(-7deg); width: 102px; }

        .pc-marker-note {
          position: absolute;
          right: 1.2%;
          bottom: 11%;
          color: rgba(39, 26, 18, .22);
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(1rem, 2vw, 1.4rem);
          font-style: italic;
          transform: rotate(-8deg);
          z-index: 0;
        }

        .pc-content {
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          gap: 1.25rem;
          padding: 4rem 4vw;
          width: 100%;
          max-width: 1100px;
          margin: 0 auto;
        }

        .pc-content-bg-deco {
          position: fixed;
          right: -5%;
          bottom: -8%;
          width: min(320px, 28vw);
          opacity: .18;
          pointer-events: none;
          z-index: 0;
          transform: rotate(12deg) translate(var(--pc-deco-x, 0px), var(--pc-deco-y, 0px));
          animation: pc-deco-float 8s ease-in-out infinite;
        }

        .pc-content .pc-footer { margin-top: auto; }

        .pc-content .pc-card-section {
          opacity: 0;
          transform: translateY(24px) scale(.97);
          transition: opacity .5s cubic-bezier(.2,.8,.2,1), transform .5s cubic-bezier(.2,.8,.2,1), box-shadow .3s ease, border-color .3s ease;
        }

        .pc-content.visible .pc-card-section {
          opacity: 1;
          transform: translateY(0) scale(1);
        }

        .pc-content.visible .pc-card-section:nth-child(2) { transition-delay: .08s; }
        .pc-content.visible .pc-card-section:nth-child(3) { transition-delay: .16s; }
        .pc-content.visible .pc-card-section:nth-child(4) { transition-delay: .24s; }

        .pc-card-section:hover {
          box-shadow: 0 24px 48px rgba(72, 44, 19, .12);
          border-color: rgba(211, 18, 27, .1);
          transform: translateY(-2px);
        }

        .pc-content.visible .pc-card-section .pc-chip {
          animation: pc-chip-pop .4s cubic-bezier(.34,1.56,.64,1) both;
        }

        .pc-content.visible .pc-card-section .pc-chip:nth-child(1) { animation-delay: .05s; }
        .pc-content.visible .pc-card-section .pc-chip:nth-child(2) { animation-delay: .1s; }
        .pc-content.visible .pc-card-section .pc-chip:nth-child(3) { animation-delay: .15s; }
        .pc-content.visible .pc-card-section .pc-chip:nth-child(4) { animation-delay: .2s; }
        .pc-content.visible .pc-card-section .pc-chip:nth-child(5) { animation-delay: .25s; }
        .pc-content.visible .pc-card-section .pc-chip:nth-child(6) { animation-delay: .3s; }
        .pc-content.visible .pc-card-section .pc-chip:nth-child(7) { animation-delay: .35s; }
        .pc-content.visible .pc-card-section .pc-chip:nth-child(8) { animation-delay: .4s; }

        .pc-content.visible .pc-card-section .pc-note {
          animation: pc-fade-up .5s cubic-bezier(.2,.8,.2,1) both;
        }

        .pc-content.visible .pc-card-section .pc-note:nth-child(1) { animation-delay: .05s; }
        .pc-content.visible .pc-card-section .pc-note:nth-child(2) { animation-delay: .12s; }
        .pc-content.visible .pc-card-section .pc-note:nth-child(3) { animation-delay: .19s; }

        .pc-card-section {
          background: rgba(255, 250, 241, .78);
          border: 1px solid rgba(91, 66, 38, .08);
          border-radius: 24px;
          box-shadow: 0 18px 40px rgba(72, 44, 19, .08);
          padding: clamp(1.25rem, 2.5vw, 2rem);
          position: relative;
          overflow: hidden;
        }

        .pc-card-section::after {
          content: '';
          position: absolute;
          inset: auto -10% -25% auto;
          width: 220px;
          height: 220px;
          background: radial-gradient(circle, rgba(211, 18, 27, .07), transparent 68%);
          pointer-events: none;
        }

        .pc-section-label { color: #d3121b; margin-bottom: .6rem; }

        .pc-section-title {
          margin: 0;
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2rem, 4vw, 3.5rem);
          line-height: .95;
          letter-spacing: -.03em;
        }

        .pc-section-rule {
          width: 44px;
          height: 2px;
          margin: 1rem 0 1.15rem;
          background: #d3121b;
        }

        /* WHO I AM */
        .pc-who-section {
          position: relative;
          min-height: 100vh;
          background: #f6efe1 url(${whoAmIBg.src}) center/cover no-repeat;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 6rem 4vw;
        }

        .pc-who-inner {
          display: grid;
          grid-template-columns: 5fr 7fr;
          gap: 2rem;
          align-items: center;
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        .pc-who-content { position: relative; z-index: 10; padding-left: 1rem; }

        .pc-who-title {
          font-family: 'Comic Sans MS', cursive, sans-serif;
          font-size: clamp(2.5rem, 5vw, 4rem);
          font-weight: 700;
          color: #745903;
          transform: rotate(-2deg);
          margin-bottom: 2rem;
          line-height: 1.1;
        }

        .pc-who-text {
          font-family: 'JetBrains Mono', monospace;
          font-size: .875rem;
          line-height: 1.8;
          color: #4d463b;
          text-transform: uppercase;
          letter-spacing: .12em;
          text-align: justify;
          max-width: 28rem;
        }

        .pc-who-photos { position: relative; height: 600px; margin-top: 3rem; }

        .pc-who-doodle {
          position: absolute;
          top: 0;
          right: 2rem;
          width: 80px;
          height: 80px;
          z-index: 30;
          transform: rotate(12deg);
          filter: drop-shadow(2px 2px 4px rgba(0,0,0,.15));
          opacity: .85;
        }

        .pc-who-torn-paper {
          position: absolute;
          background-size: cover;
          background-position: center;
          box-shadow: 2px 2px 10px rgba(0,0,0,.12);
        }

        .pc-who-torn-green {
          bottom: 0;
          left: 0;
          width: 380px;
          height: 480px;
          transform: rotate(6deg);
          z-index: 20;
          background-color: #7a9e7e;
          background-image:
            radial-gradient(ellipse at 20% 30%, rgba(255,255,255,.15) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 70%, rgba(0,0,0,.08) 0%, transparent 50%);
          clip-path: polygon(
            2% 0%, 5% 1%, 8% 0%, 12% 2%, 15% 0%, 18% 1%, 22% 0%, 25% 2%, 28% 0%,
            32% 1%, 35% 0%, 38% 2%, 42% 0%, 45% 1%, 48% 0%, 52% 2%, 55% 0%, 58% 1%,
            62% 0%, 65% 2%, 68% 0%, 72% 1%, 75% 0%, 78% 2%, 82% 0%, 85% 1%, 88% 0%,
            92% 2%, 95% 0%, 98% 1%, 100% 3%,
            100% 5%, 99% 8%, 100% 12%, 99% 15%, 100% 18%, 99% 22%, 100% 25%, 99% 28%,
            100% 32%, 99% 35%, 100% 38%, 99% 42%, 100% 45%, 99% 48%, 100% 52%, 99% 55%,
            100% 58%, 99% 62%, 100% 65%, 99% 68%, 100% 72%, 99% 75%, 100% 78%, 99% 82%,
            100% 85%, 99% 88%, 100% 92%, 99% 95%, 100% 97%,
            98% 100%, 95% 99%, 92% 100%, 88% 99%, 85% 100%, 82% 99%, 78% 100%, 75% 99%,
            72% 100%, 68% 99%, 65% 100%, 62% 99%, 58% 100%, 55% 99%, 52% 100%, 48% 99%,
            45% 100%, 42% 99%, 38% 100%, 35% 99%, 32% 100%, 28% 99%, 25% 100%, 22% 99%,
            18% 100%, 15% 99%, 12% 100%, 8% 99%, 5% 100%, 2% 99%, 0% 97%,
            0% 95%, 1% 92%, 0% 88%, 1% 85%, 0% 82%, 1% 78%, 0% 75%, 1% 72%,
            0% 68%, 1% 65%, 0% 62%, 1% 58%, 0% 55%, 1% 52%, 0% 48%, 1% 45%,
            0% 42%, 1% 38%, 0% 35%, 1% 32%, 0% 28%, 1% 25%, 0% 22%, 1% 18%,
            0% 15%, 1% 12%, 0% 8%, 1% 5%, 0% 3%
          );
        }

        .pc-who-torn-chevron {
          bottom: 2rem;
          right: -2rem;
          width: 340px;
          height: 440px;
          transform: rotate(-3deg);
          z-index: 10;
          background-color: #f5e6c8;
          background-image:
            repeating-linear-gradient(135deg, transparent, transparent 20px, rgba(200, 170, 100, .3) 20px, rgba(200, 170, 100, .3) 40px),
            repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(220, 190, 120, .25) 20px, rgba(220, 190, 120, .25) 40px);
          clip-path: polygon(
            3% 0%, 6% 2%, 10% 0%, 14% 1%, 18% 0%, 22% 2%, 26% 0%, 30% 1%, 34% 0%,
            38% 2%, 42% 0%, 46% 1%, 50% 0%, 54% 2%, 58% 0%, 62% 1%, 66% 0%, 70% 2%,
            74% 0%, 78% 1%, 82% 0%, 86% 2%, 90% 0%, 94% 1%, 97% 0%, 100% 2%,
            100% 6%, 99% 10%, 100% 14%, 99% 18%, 100% 22%, 99% 26%, 100% 30%, 99% 34%,
            100% 38%, 99% 42%, 100% 46%, 99% 50%, 100% 54%, 99% 58%, 100% 62%, 99% 66%,
            100% 70%, 99% 74%, 100% 78%, 99% 82%, 100% 86%, 99% 90%, 100% 94%, 99% 97%,
            97% 100%, 94% 99%, 90% 100%, 86% 99%, 82% 100%, 78% 99%, 74% 100%, 70% 99%,
            66% 100%, 62% 99%, 58% 100%, 54% 99%, 50% 100%, 46% 99%, 42% 100%, 38% 99%,
            34% 100%, 30% 99%, 26% 100%, 22% 99%, 18% 100%, 14% 99%, 10% 100%, 6% 99%,
            3% 100%, 0% 98%,
            0% 94%, 1% 90%, 0% 86%, 1% 82%, 0% 78%, 1% 74%, 0% 70%, 1% 66%,
            0% 62%, 1% 58%, 0% 54%, 1% 50%, 0% 46%, 1% 42%, 0% 38%, 1% 34%,
            0% 30%, 1% 26%, 0% 22%, 1% 18%, 0% 14%, 1% 10%, 0% 6%, 1% 2%
          );
        }

        .pc-who-polaroid {
          position: absolute;
          top: 45%;
          left: 50%;
          transform: translate(-50%, -50%) rotate(2deg);
          background: #fff;
          padding: 12px 12px 48px 12px;
          box-shadow: 0 10px 25px rgba(0,0,0,.15);
        }

        .pc-who-torn-chevron .pc-who-polaroid {
          top: 50%;
          transform: translate(-50%, -50%) rotate(-3deg);
        }

        .pc-who-polaroid-img { width: 280px; height: 220px; object-fit: cover; display: block; }
        .pc-who-torn-chevron .pc-who-polaroid-img { width: 260px; height: 200px; }

        .pc-who-polaroid-placeholder {
          width: 280px;
          height: 220px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: rgba(255,255,255,.5);
          backdrop-filter: blur(4px);
          border: 2px dashed rgba(90, 66, 0, .3);
          color: rgba(90, 66, 0, .5);
          font-size: .75rem;
          font-weight: 600;
          letter-spacing: .06em;
          gap: .5rem;
        }

        .pc-who-torn-chevron .pc-who-polaroid-placeholder { width: 260px; height: 200px; }
        .pc-who-polaroid-placeholder svg { width: 32px; height: 32px; opacity: .6; }

        .pc-who-section::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, rgba(246,239,225,.8) 0%, rgba(246,239,225,.4) 40%, transparent 60%);
          pointer-events: none;
          z-index: 1;
        }

        .pc-who-content,
        .pc-who-photos {
          opacity: 0;
          transform: translateY(32px);
          transition: opacity .6s cubic-bezier(.2,.8,.2,1), transform .6s cubic-bezier(.2,.8,.2,1);
        }

        .pc-who-section.visible .pc-who-content { opacity: 1; transform: translateY(0); }
        .pc-who-section.visible .pc-who-photos { opacity: 1; transform: translateY(0); transition-delay: .14s; }

        .pc-who-content .pc-who-title,
        .pc-who-content .pc-who-text {
          opacity: 0;
          transform: translateY(14px);
          transition: opacity .5s cubic-bezier(.2,.8,.2,1), transform .5s cubic-bezier(.2,.8,.2,1);
        }

        .pc-who-section.visible .pc-who-content .pc-who-title { opacity: 1; transform: translateY(0) rotate(-2deg); transition-delay: .2s; }
        .pc-who-section.visible .pc-who-content .pc-who-text { opacity: 1; transform: translateY(0); transition-delay: .28s; }

        .pc-who-torn-paper {
          opacity: 0;
          transform: translateY(20px) scale(.96);
          transition: opacity .5s cubic-bezier(.2,.8,.2,1), transform .5s cubic-bezier(.2,.8,.2,1);
        }

        .pc-who-section.visible .pc-who-torn-green { opacity: 1; transform: rotate(6deg); transition-delay: .04s; }
        .pc-who-section.visible .pc-who-torn-chevron { opacity: 1; transform: rotate(-3deg); transition-delay: .12s; }

        .pc-who-doodle { opacity: 0; transition: opacity .5s cubic-bezier(.2,.8,.2,1); }
        .pc-who-section.visible .pc-who-doodle { opacity: .85; transition-delay: .3s; }

        /* SKILLS SECTION */
        .pc-skills-section {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 6rem 4vw;
          overflow: hidden;
        }

        .pc-skills-bg {
          position: absolute;
          inset: 0;
          background: #f6efe1;
          opacity: .4;
          mix-blend-mode: multiply;
          background-image: url("data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.15'/%3E%3C/svg%3E");
          background-size: 200px 200px;
        }

        .pc-skills-inner {
          position: relative;
          z-index: 10;
          display: flex;
          flex-direction: row;
          align-items: center;
          justify-content: center;
          gap: 3rem;
          max-width: 1200px;
          width: 100%;
        }

        .pc-skills-left {
          flex: 0 0 42%;
          display: flex;
          flex-direction: column;
          align-items: center;
          position: relative;
          z-index: 20;
        }

        .pc-skills-title {
          font-family: 'Bricolage Grotesque', sans-serif;
          font-size: clamp(4rem, 10vw, 8rem);
          font-weight: 800;
          line-height: .8;
          color: #c8102e;
          transform: rotate(-6deg);
          margin-right: -3rem;
          margin-bottom: 2rem;
          text-shadow: 2px 2px 0px rgba(0,0,0,.2);
          position: relative;
          z-index: 30;
        }

        .pc-skills-avatar {
          width: 280px;
          height: 320px;
          transform: rotate(3deg);
          position: relative;
          z-index: 20;
          filter: drop-shadow(8px 12px 16px rgba(0,0,0,.25));
          margin-top: -4rem;
          overflow: hidden;
          border-radius: 20px;
          background: rgba(255,255,255,.3);
        }

        .pc-skills-avatar img { width: 100%; height: 100%; object-fit: cover; }

        .pc-skills-avatar-placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(90, 66, 0, .3);
        }

        .pc-skills-avatar-placeholder svg { width: 80px; height: 80px; }

        .pc-skills-right {
          flex: 0 0 58%;
          max-width: 600px;
          position: relative;
          z-index: 10;
        }

        .pc-skills-card {
          position: relative;
          background: #fff;
          padding: clamp(2rem, 4vw, 4rem);
          transform: rotate(1deg);
          filter: drop-shadow(8px 12px 16px rgba(0,0,0,.25));
          clip-path: polygon(
            1% 2%, 3% 0%, 6% 2%, 10% 0%, 14% 1%, 18% 0%, 22% 2%, 26% 0%, 30% 1%,
            34% 0%, 38% 2%, 42% 0%, 46% 1%, 50% 0%, 54% 2%, 58% 0%, 62% 1%, 66% 0%,
            70% 2%, 74% 0%, 78% 1%, 82% 0%, 86% 2%, 90% 0%, 94% 1%, 97% 0%, 99% 2%,
            100% 4%, 99% 8%, 100% 12%, 99% 16%, 100% 20%, 99% 24%, 100% 28%, 99% 32%,
            100% 36%, 99% 40%, 100% 44%, 99% 48%, 100% 52%, 99% 56%, 100% 60%, 99% 64%,
            100% 68%, 99% 72%, 100% 76%, 99% 80%, 100% 84%, 99% 88%, 100% 92%, 99% 96%,
            98% 100%, 94% 99%, 90% 100%, 86% 99%, 82% 100%, 78% 99%, 74% 100%, 70% 99%,
            66% 100%, 62% 99%, 58% 100%, 54% 99%, 50% 100%, 46% 99%, 42% 100%, 38% 99%,
            34% 100%, 30% 99%, 26% 100%, 22% 99%, 18% 100%, 14% 99%, 10% 100%, 6% 99%,
            2% 100%, 0% 97%,
            1% 93%, 0% 89%, 1% 85%, 0% 81%, 1% 77%, 0% 73%, 1% 69%, 0% 65%,
            1% 61%, 0% 57%, 1% 53%, 0% 49%, 1% 45%, 0% 41%, 1% 37%, 0% 33%,
            1% 29%, 0% 25%, 1% 21%, 0% 17%, 1% 13%, 0% 9%, 1% 5%, 0% 3%
          );
        }

        .pc-skills-card-bg {
          position: absolute;
          inset: 0;
          background: #f6efe1;
          opacity: .5;
          background-image: url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='p'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23p)' opacity='.1'/%3E%3C/svg%3E");
          background-size: 100px 100px;
        }

        .pc-skills-card-content { position: relative; z-index: 10; text-align: center; }

        .pc-skills-card-title {
          font-family: 'Bricolage Grotesque', sans-serif;
          font-size: clamp(1.2rem, 2.5vw, 1.6rem);
          font-weight: 600;
          color: #1c1c1a;
          letter-spacing: .05em;
          text-transform: uppercase;
          margin-bottom: 1.5rem;
        }

        .pc-skills-card-text {
          font-family: 'Karla', sans-serif;
          font-size: 1rem;
          line-height: 1.7;
          color: #4d463b;
          text-transform: uppercase;
          letter-spacing: .08em;
          margin-bottom: 1.5rem;
        }

        .pc-skills-doodle {
          position: absolute;
          bottom: -3rem;
          right: -1.5rem;
          width: 100px;
          height: 100px;
          transform: rotate(-12deg);
          z-index: 30;
          filter: drop-shadow(4px 4px 0px rgba(0,0,0,.1));
        }

        /* PROJECT SECTION */
        .pc-project-section {
          position: relative;
          width: 100vw;
          margin-left: calc(-50vw + 50%);
          height: 100vh;
          overflow: hidden;
          background: #f2f1eb;
        }

        .pc-project-bg {
          position: absolute;
          inset: 0;
          z-index: 0;
        }

        .pc-project-bg-img {
          position: absolute;
          width: 75vw;
          height: auto;
          top: -30%;
          left: 15%;
          transform: rotate(-90deg);
          transform-origin: center center;
          opacity: .9;
        }

        .pc-project-white-card {
          position: absolute;
          width: 42vw;
          max-width: 811px;
          left: 49%;
          top: 12%;
          z-index: 2;
        }

        .pc-project-white-card-img {
          width: 100%;
          height: auto;
          filter: drop-shadow(0 8px 24px rgba(0,0,0,.12));
        }

        .pc-project-photo-container {
          position: absolute;
          width: 26vw;
          max-width: 506px;
          left: 57%;
          top: 20%;
          z-index: 3;
        }

        .pc-project-photo-clip {
          width: 100%;
          aspect-ratio: 4 / 5;
          overflow: hidden;
        }

        .pc-project-photo-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .pc-project-photo-placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: rgba(255,255,255,.5);
          border: 2px dashed rgba(120, 93, 43, .3);
          color: rgba(120, 93, 43, .5);
          font-size: .75rem;
          font-weight: 600;
          gap: .5rem;
        }

        .pc-project-photo-placeholder svg {
          width: 48px;
          height: 48px;
          opacity: .5;
        }

        .pc-project-deco {
          position: absolute;
          z-index: 5;
          pointer-events: none;
        }

        .pc-project-deco img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          filter: drop-shadow(2px 4px 6px rgba(0,0,0,.1));
        }

        .pc-project-whale {
          width: 15vw;
          max-width: 295px;
          left: 79%;
          top: 6%;
        }

        .pc-project-panda {
          width: 15vw;
          max-width: 282px;
          left: 47%;
          top: 66%;
        }

        .pc-project-heart {
          width: 13vw;
          max-width: 242px;
          left: 81%;
          top: 70%;
        }

        .pc-project-text-group {
          position: absolute;
          left: 9%;
          top: 24%;
          z-index: 10;
        }

        .pc-project-subtitle {
          font-family: 'Bricolage Grotesque', sans-serif;
          font-size: clamp(5rem, 12vw, 11rem);
          font-weight: 800;
          color: #4d4d4d;
          text-transform: uppercase;
          line-height: .85;
          margin: 0;
        }

        .pc-project-title {
          font-family: 'Bricolage Grotesque', sans-serif;
          font-size: clamp(5rem, 12vw, 11rem);
          font-weight: 800;
          color: #785d2b;
          text-transform: uppercase;
          line-height: .85;
          margin: 0;
        }

        .pc-project-desc {
          font-family: 'JetBrains Mono', monospace;
          font-size: clamp(.7rem, 1.2vw, 1rem);
          line-height: 1.7;
          color: #4d4d4d;
          text-transform: uppercase;
          letter-spacing: .06em;
          max-width: 32rem;
          margin-top: 2rem;
        }

        @media (max-width: 980px) {
          .pc-project-section {
            height: auto;
            min-height: 100vh;
            padding: 4rem 2rem;
          }

          .pc-project-bg-img {
            width: 100vw;
            top: 0;
            left: 0;
            transform: none;
          }

          .pc-project-white-card {
            left: 5%;
            top: 5%;
            width: 90%;
          }

          .pc-project-photo-container {
            left: 15%;
            top: 15%;
            width: 70%;
          }

          .pc-project-text-group {
            position: relative;
            left: auto;
            top: auto;
            padding-top: 2rem;
          }

          .pc-project-deco {
            display: none;
          }
        }

        /* SECOND PROJECT LAYOUT */
        .pc-project-section-2 {
          background: #f2f1eb;
        }

        .pc-project-2-title {
          position: absolute;
          left: 5.6%;
          top: 10%;
          z-index: 10;
        }

        .pc-project-2-title-text {
          font-family: 'Bricolage Grotesque', sans-serif;
          font-size: clamp(4rem, 9vw, 9rem);
          font-weight: 700;
          color: #4a646d;
          line-height: .88;
          letter-spacing: -.04em;
          display: block;
          max-width: 600px;
        }

        .pc-project-2-desc {
          position: absolute;
          right: 5%;
          top: 10%;
          width: 30%;
          max-width: 350px;
          z-index: 10;
        }

        .pc-project-2-desc p {
          font-family: 'JetBrains Mono', monospace;
          font-size: clamp(.7rem, 1.1vw, .9rem);
          line-height: 1.7;
          color: #4d4d4d;
          text-transform: uppercase;
          letter-spacing: .06em;
          margin: 0;
        }

        .pc-project-2-blue-mesh {
          position: absolute;
          width: 34vw;
          max-width: 652px;
          left: 25%;
          top: 33%;
          transform: rotate(31.6deg);
          z-index: 2;
        }

        .pc-project-2-blue-mesh img {
          width: 100%;
          height: auto;
          filter: drop-shadow(0 4px 12px rgba(0,0,0,.1));
        }

        .pc-project-2-yellow-memo {
          position: absolute;
          width: 16vw;
          max-width: 312px;
          left: 7%;
          top: 45%;
          transform: rotate(-6deg);
          z-index: 3;
        }

        .pc-project-2-yellow-memo img {
          width: 100%;
          height: auto;
          filter: drop-shadow(0 4px 12px rgba(0,0,0,.1));
        }

        .pc-project-2-polaroid-1 {
          position: absolute;
          width: 16vw;
          max-width: 312px;
          left: 7%;
          top: 46%;
          transform: rotate(-6deg);
          z-index: 4;
        }

        .pc-project-2-polaroid-2 {
          position: absolute;
          width: 16vw;
          max-width: 312px;
          left: 33%;
          top: 48%;
          transform: rotate(10.8deg);
          z-index: 4;
        }

        .pc-project-2-cutout {
          position: absolute;
          width: 40vw;
          max-width: 770px;
          right: 5%;
          top: 30%;
          z-index: 5;
        }

        .pc-project-2-cutout img {
          width: 100%;
          height: auto;
          filter: drop-shadow(4px 8px 12px rgba(0,0,0,.12));
        }

        .pc-project-2-swan {
          width: 13vw;
          max-width: 241px;
          left: 16%;
          bottom: 10%;
        }

        .pc-project-2-rabbit {
          width: 10vw;
          max-width: 192px;
          left: 49%;
          top: 35%;
        }

        @media (max-width: 980px) {
          .pc-project-2-title {
            position: relative;
            left: auto;
            top: auto;
            padding: 2rem;
          }

          .pc-project-2-desc {
            position: relative;
            right: auto;
            top: auto;
            width: 100%;
            padding: 0 2rem;
          }

          .pc-project-2-blue-mesh,
          .pc-project-2-yellow-memo,
          .pc-project-2-polaroid-1,
          .pc-project-2-polaroid-2,
          .pc-project-2-cutout {
            position: relative;
            left: auto;
            top: auto;
            transform: none;
            width: 80%;
            margin: 1rem auto;
          }
        }

        /* THIRD PROJECT LAYOUT */
        .pc-project-section-3 {
          background: #f2f1eb;
        }

        .pc-project-3-lined-paper {
          position: absolute;
          width: 76vw;
          max-width: 1467px;
          left: -10%;
          top: -25%;
          z-index: 1;
        }

        .pc-project-3-lined-paper img {
          width: 100%;
          height: auto;
        }

        .pc-project-3-brown-cardboard {
          position: absolute;
          width: 63vw;
          max-width: 1211px;
          right: 0;
          top: 0;
          z-index: 2;
        }

        .pc-project-3-brown-cardboard img {
          width: 100%;
          height: auto;
        }

        .pc-project-3-yellow-memo {
          position: absolute;
          width: 37vw;
          max-width: 706px;
          left: 40%;
          top: 36%;
          transform: rotate(9.5deg);
          z-index: 3;
        }

        .pc-project-3-yellow-memo img {
          width: 100%;
          height: auto;
          filter: drop-shadow(0 4px 12px rgba(0,0,0,.1));
        }

        .pc-project-3-polaroid-1 {
          position: absolute;
          width: 18vw;
          max-width: 353px;
          left: 47%;
          top: 49%;
          transform: rotate(3.9deg);
          z-index: 4;
        }

        .pc-project-3-polaroid-2 {
          position: absolute;
          width: 23vw;
          max-width: 446px;
          left: 68%;
          top: 14%;
          transform: rotate(-6.1deg);
          z-index: 4;
        }

        .pc-project-3-cutout {
          position: absolute;
          width: 15vw;
          max-width: 285px;
          right: 5%;
          top: 58%;
          z-index: 5;
        }

        .pc-project-3-cutout img {
          width: 100%;
          height: auto;
          filter: drop-shadow(4px 8px 12px rgba(0,0,0,.12));
        }

        .pc-project-3-blue-washi {
          width: 9vw;
          max-width: 166px;
          left: 47%;
          top: 35%;
          transform: rotate(82deg);
        }

        .pc-project-3-red-washi {
          width: 7vw;
          max-width: 142px;
          right: 12%;
          bottom: 10%;
          transform: rotate(10deg);
        }

        .pc-project-3-text-group {
          position: absolute;
          left: 5.6%;
          top: 25%;
          z-index: 10;
          max-width: 500px;
        }

        .pc-project-3-desc {
          font-family: 'JetBrains Mono', monospace;
          font-size: clamp(.7rem, 1.1vw, .9rem);
          line-height: 1.7;
          color: #4d4d4d;
          text-transform: uppercase;
          letter-spacing: .06em;
          margin: 0 0 2rem;
        }

        .pc-project-3-title {
          font-family: 'Bricolage Grotesque', sans-serif;
          font-size: clamp(4rem, 9vw, 9rem);
          font-weight: 700;
          color: #734e0a;
          line-height: .88;
          letter-spacing: -.04em;
          margin: 0;
        }

        @media (max-width: 980px) {
          .pc-project-3-lined-paper,
          .pc-project-3-brown-cardboard,
          .pc-project-3-yellow-memo,
          .pc-project-3-polaroid-1,
          .pc-project-3-polaroid-2,
          .pc-project-3-cutout {
            position: relative;
            left: auto;
            top: auto;
            right: auto;
            transform: none;
            width: 80%;
            margin: 1rem auto;
          }

          .pc-project-3-text-group {
            position: relative;
            left: auto;
            top: auto;
            padding: 2rem;
          }
        }

        .pc-text {
          font-size: .98rem;
          line-height: 1.8;
          color: rgba(39, 26, 18, .74);
          max-width: 62ch;
        }

        .pc-chip-grid { display: flex; flex-wrap: wrap; gap: .65rem; }

        .pc-chip {
          padding: .7rem .95rem;
          border-radius: 999px;
          color: #d3121b;
          background: rgba(210, 18, 27, .04);
          border: 1px solid rgba(210, 18, 27, .1);
        }

        .pc-timeline {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 1rem;
        }

        .pc-note {
          background: rgba(255, 255, 255, .6);
          border-radius: 18px;
          border: 1px solid rgba(91, 66, 38, .06);
          padding: 1rem 1rem 1.1rem;
          box-shadow: 0 8px 22px rgba(72, 44, 19, .05);
        }

        .pc-note .pc-mini-label { position: static; display: block; margin-bottom: .65rem; }
        .pc-note-title { margin: 0; font-size: 1.05rem; line-height: 1.25; }
        .pc-note-desc { margin: .55rem 0 0; color: rgba(39, 26, 18, .68); font-size: .9rem; line-height: 1.7; }

        .pc-contact-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
          align-items: start;
        }

        .pc-contact-list { display: grid; gap: .85rem; }

        .pc-contact-row {
          display: flex;
          gap: .85rem;
          align-items: flex-start;
          padding: .95rem 1rem;
          background: rgba(255, 255, 255, .64);
          border-radius: 16px;
          border: 1px solid rgba(91, 66, 38, .06);
        }

        .pc-contact-icon {
          width: 36px;
          height: 36px;
          border-radius: 12px;
          display: grid;
          place-items: center;
          background: rgba(210, 18, 27, .08);
          color: #d3121b;
          flex: 0 0 auto;
        }

        .pc-contact-value { letter-spacing: .03em; font-size: .72rem; color: rgba(39, 26, 18, .56); margin-top: .2rem; }

        .pc-social {
          display: flex;
          flex-wrap: wrap;
          gap: .75rem;
          margin-top: 1rem;
        }

        .pc-social a {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: .8rem 1rem;
          border-radius: 999px;
          text-decoration: none;
          color: #271a12;
          border: 1px solid rgba(91, 66, 38, .08);
          background: rgba(255, 255, 255, .62);
          font-size: .74rem;
          font-weight: 700;
          letter-spacing: .12em;
          text-transform: uppercase;
          transition: transform .2s ease, box-shadow .2s ease, border-color .2s ease;
        }

        .pc-social a:hover {
          transform: translateY(-2px);
          border-color: rgba(211, 18, 27, .22);
          box-shadow: 0 8px 20px rgba(72, 44, 19, .08);
        }

        .pc-footer {
          padding: 1rem 4vw 3rem;
          color: rgba(39, 26, 18, .35);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
        }

        .pc-footer-note { color: rgba(39, 26, 18, .38); }

        .pc-reveal {
          opacity: 0;
          transform: translateY(22px);
          transition: opacity .65s cubic-bezier(.2,.8,.2,1), transform .65s cubic-bezier(.2,.8,.2,1);
        }

        .pc-reveal.visible { opacity: 1; transform: translateY(0); }
        .pc-reveal.delay-1 { transition-delay: .08s; }
        .pc-reveal.delay-2 { transition-delay: .16s; }
        .pc-reveal.delay-3 { transition-delay: .24s; }

        @keyframes pc-float {
          0%, 100% { transform: translate3d(0, 0, 0) rotate(var(--pc-rotate)); }
          50% { transform: translate3d(0, -10px, 0) rotate(calc(var(--pc-rotate) + 1deg)); }
        }

        @keyframes pc-deco-float {
          0%, 100% { translate: 0 0; }
          50% { translate: -8px -8px; }
        }

        @keyframes pc-chip-pop {
          0% { opacity: 0; transform: scale(.85); }
          100% { opacity: 1; transform: scale(1); }
        }

        @keyframes pc-fade-up {
          0% { opacity: 0; transform: translateY(12px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 980px) {
          .pc-contact-grid { grid-template-columns: 1fr; }
          .pc-timeline { grid-template-columns: 1fr; }
          .pc-skills-inner { flex-direction: column; gap: 2rem; }
          .pc-skills-left { flex: none; width: 100%; }
          .pc-skills-right { flex: none; width: 100%; max-width: 100%; }
          .pc-skills-title { margin-right: 0; margin-bottom: 1rem; }
          .pc-skills-avatar { width: 220px; height: 260px; margin-top: 0; }
          .pc-hero-inner { min-height: 820px; }
          .pc-polaroid-left { left: 2%; }
          .pc-polaroid-right { right: 2%; }
        }

        @media (max-width: 860px) {
          .pc-who-inner { grid-template-columns: 1fr; gap: 2rem; }
          .pc-who-content { padding-left: 0; text-align: center; }
          .pc-who-title { transform: rotate(-1deg); }
          .pc-who-text { max-width: 100%; margin: 0 auto; }
          .pc-who-photos { height: 400px; }
          .pc-who-torn-green { width: 280px; height: 350px; left: 5%; }
          .pc-who-torn-chevron { width: 250px; height: 320px; right: 5%; }
          .pc-who-polaroid-img { width: 200px; height: 160px; }
          .pc-who-torn-chevron .pc-who-polaroid-img { width: 180px; height: 140px; }
          .pc-who-polaroid-placeholder { width: 200px; height: 160px; }
          .pc-who-torn-chevron .pc-who-polaroid-placeholder { width: 180px; height: 140px; }
          .pc-who-doodle { width: 60px; height: 60px; right: 1rem; }
        }

        @media (max-width: 760px) {
          .pc-nav { padding: 1rem 1rem; }
          .pc-nav-links { display: none; }
          .pc-hero { padding-top: 5.4rem; min-height: auto; }
          .pc-hero-inner { min-height: 900px; }
          .pc-title { inset: 23% 3% auto; font-size: clamp(5.4rem, 21vw, 9.8rem); }
          .pc-handle { top: .6rem; right: .75rem; font-size: .76rem; }
          .pc-polaroid { width: 176px; padding: 11px 11px 15px; }
          .pc-polaroid-left { top: 10.5%; left: 0.5%; }
          .pc-polaroid-right { top: 42%; right: 0.5%; }
          .pc-center-note { width: min(390px, 88vw); height: 330px; bottom: -8%; }
          .pc-mini-label { bottom: 8%; left: 4%; font-size: .72rem; }
          .pc-social-strip { left: 4%; bottom: 5%; gap: .5rem; }
          .pc-social-pill { width: 38px; height: 38px; }
          .pc-media-sticker { width: 46px; height: 46px; }
          .pc-media-sticker svg { width: 20px; height: 20px; }
          .pc-footer { flex-direction: column; align-items: flex-start; }
        }

        @media (prefers-reduced-motion: reduce) {
          html { scroll-behavior: auto; }
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
          .pc-reveal, .pc-polaroid, .pc-title-letter, .pc-hero-avatar,
          .pc-who-content, .pc-who-photos, .pc-who-torn-paper, .pc-who-doodle {
            opacity: 1;
            transform: none;
          }
        }
      `}</style>

      <div className="pc-page">
        <nav className="pc-nav">
          <div className="pc-brand">{d.profile.name || "PORTFOLIO"}</div>
          <div className="pc-nav-links">
            <a href="#hero">Hero</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
          </div>
        </nav>

        <main className="pc-shell">
          <HeroSection
            data={d}
            heroRef={heroRef}
            onSectionRef={(el) => { sectionRefs.current[0] = el; }}
            activeHandle={activeHandle}
          />

          <WhoAmISection
            data={d}
            onSectionRef={(el) => { sectionRefs.current[1] = el; }}
          />

          <div
            ref={(el) => { sectionRefs.current[2] = el; }}
            data-section={2}
            className="pc-content"
          >
            <img ref={decoRef} src="/assets/canva-frame-2.png" alt="" className="pc-content-bg-deco" aria-hidden="true" />
            <SkillsSection data={d} description={sections[0].description} />
            <ProjectSection data={d} index={0} />
            <ProjectSection data={d} index={1} />
            <ProjectSection data={d} index={2} />
            <footer className="pc-footer">
              <div className="pc-footer-note">{d.profile.name}</div>
              <div className="pc-footer-note">Handmade collage portfolio theme</div>
            </footer>
          </div>
        </main>
      </div>
    </>
  );
}
