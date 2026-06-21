"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { PortfolioProps } from "@/types";
import paperBackground from "./s.jpg";
import whoAmIBg from "./s.png";
import { PaperCollageData, defaultData } from "./types";

type SocialKey = keyof PaperCollageData["social"];
type MediaKey = "camera" | "video" | "mic" | "megaphone" | "broadcast" | "calendar";

function SocialIcon({ type }: { type: SocialKey }) {
  switch (type) {
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "tiktok":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M14 3v10.2a4.2 4.2 0 1 1-3-4.02" />
          <path d="M14 3c.9 2.3 2.7 4.1 5 4.7" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="6" width="18" height="12" rx="4" />
          <path d="M10 9l5 3-5 3V9z" fill="currentColor" stroke="none" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M8 10v6" />
          <path d="M8 7.5v.2" />
          <path d="M12 16v-3.2c0-1.2.7-2.1 1.9-2.1 1 0 1.6.7 1.6 2.1V16" />
        </svg>
      );
    case "twitter":
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M20 7.5c-.6.3-1.3.5-2 .6a3.2 3.2 0 0 0-5.6 2.2v1a9 9 0 0 1-6.5-3.3s-3.5 7 4.5 10a10 10 0 0 1-6 1.5c8 4.4 17.5-1.6 17.5-10v-.5c.7-.5 1.3-1.2 1.7-2z" />
        </svg>
      );
  }
}

function MediaIcon({ type }: { type: MediaKey }) {
  switch (type) {
    case "camera":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 7h4l2-2h4l2 2h4v11H4z" />
          <circle cx="12" cy="13" r="3.5" />
        </svg>
      );
    case "video":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="6" width="13" height="12" rx="2" />
          <path d="M16 10l5-3v10l-5-3z" fill="currentColor" stroke="none" />
        </svg>
      );
    case "mic":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="9" y="3" width="6" height="12" rx="3" />
          <path d="M5 12a7 7 0 0 0 14 0" />
          <path d="M12 19v2" />
        </svg>
      );
    case "megaphone":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 13l12-6v10L3 11z" />
          <path d="M15 8l5-2v12l-5-2" />
          <path d="M7 14l1.5 5" />
        </svg>
      );
    case "broadcast":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="2" />
          <path d="M7 12a5 5 0 0 1 10 0" />
          <path d="M4 12a8 8 0 0 1 16 0" />
          <path d="M12 6v-2" />
        </svg>
      );
    case "calendar":
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M8 3v4M16 3v4M3 9h18" />
        </svg>
      );
  }
}

function Tape({ className = "" }: { className?: string }) {
  return <div className={`pc-tape ${className}`} aria-hidden="true" />;
}

function Polaroid({
  src,
  title,
  subtitle,
  rotate,
  align = "center",
  className = "",
}: {
  src: string;
  title: string;
  subtitle: string;
  rotate: number;
  align?: "left" | "center" | "right";
  className?: string;
}) {
  return (
    <div className={`pc-polaroid ${className}`.trim()} style={{ "--pc-rotate": `${rotate}deg` } as CSSProperties}>
      <Tape className="pc-polaroid-tape-top" />
      <Tape className="pc-polaroid-tape-bottom" />
      <div className="pc-polaroid-frame">
        <img
          src={src}
          alt={title}
          className="pc-polaroid-image"
          style={{ objectPosition: align === "left" ? "22% center" : align === "right" ? "78% center" : "center center" }}
        />
      </div>
      <div className="pc-polaroid-caption">
        <div className="pc-polaroid-title">{title}</div>
        <div className="pc-polaroid-subtitle">{subtitle}</div>
      </div>
    </div>
  );
}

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

  const leftHeroImage = d.heroImages.left || d.profile.avatar || "/assets/images/avatar.jpg";
  const centerHeroImage = d.heroImages.center || d.profile.avatar || "/assets/images/avatar.jpg";
  const rightHeroImage = d.heroImages.right || d.profile.avatar || "/assets/images/avatar.jpg";
  const socialEntries = (["instagram", "tiktok", "youtube", "linkedin", "twitter"] as SocialKey[])
    .filter((key) => Boolean(d.social[key]))
    .map((key) => ({ key, href: d.social[key] }));
  const mediaIcons: MediaKey[] = ["camera", "video", "mic", "megaphone", "broadcast", "calendar"];
  const heroRef = useRef<HTMLElement | null>(null);
  const [whoPhoto1, setWhoPhoto1] = useState(d.whoAmI.photo1 || "");
  const [whoPhoto2, setWhoPhoto2] = useState(d.whoAmI.photo2 || "");
  const whoFile1Ref = useRef<HTMLInputElement>(null);
  const whoFile2Ref = useRef<HTMLInputElement>(null);

  const handleWhoUpload = (setter: (v: string) => void) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setter(URL.createObjectURL(file));
  };
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const visibleRef = useRef<Set<number>>(new Set());
  const decoRef = useRef<HTMLImageElement | null>(null);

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

  // Re-sync visible classes after any React re-render (e.g. photo upload)
  useLayoutEffect(() => {
    sectionRefs.current.forEach((el) => {
      if (!el) return;
      const idx = Number(el.dataset.section);
      el.classList.toggle("visible", visibleRef.current.has(idx));
    });
  });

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

  // Parallax for section 2 decorative image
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
          const centerY = rect.top + rect.height / 2;
          const viewCenter = viewH / 2;
          const offset = (centerY - viewCenter) / viewH;
          // Map offset to -15px to 15px parallax
          const parallaxY = offset * -15;
          const parallaxX = offset * 8;
          deco.style.setProperty("--pc-deco-y", `${parallaxY}px`);
          deco.style.setProperty("--pc-deco-x", `${parallaxX}px`);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const sections = [
    {
      id: "skills",
      label: "02 SKILLS",
      title: "Tools and strengths",
      description: "A compact overview of what lives inside this scrapbook.",
    },
    {
      id: "timeline",
      label: "03 TIMELINE",
      title: "Research, activities, and experience",
      description: "Selected moments arranged like notes on a corkboard.",
    },
    {
      id: "contact",
      label: "04 CONTACT",
      title: "Let's make something memorable",
      description: "Ready to connect across school, work, or creative collaborations.",
    },
  ];

  const activeHandle = `@${(d.profile.name || "REALLYGREATSITE")
    .replace(/[^a-zA-Z0-9]+/g, "")
    .toUpperCase()
    .slice(0, 16) || "REALLYGREATSITE"}`;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Permanent+Marker&family=Cormorant+Garamond:wght@500;600;700&display=swap');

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

        .pc-brand {
          color: #d3121b;
          pointer-events: auto;
        }

        .pc-nav-links {
          display: flex;
          gap: 1rem;
          pointer-events: auto;
        }

        .pc-nav-links a {
          color: rgba(39, 26, 18, .55);
          text-decoration: none;
        }

        .pc-nav-links a:hover {
          color: #d3121b;
        }

        .pc-shell {
          width: 100%;
          max-width: none;
          margin: 0;
        }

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
          transition:
            opacity .7s cubic-bezier(.2,.8,.2,1),
            transform .7s cubic-bezier(.2,.8,.2,1),
            filter .7s cubic-bezier(.2,.8,.2,1);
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
          transition:
            opacity .7s cubic-bezier(.2,.8,.2,1),
            transform .8s cubic-bezier(.25,.1,.25,1);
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

        .pc-center-note::before {
          content: none;
        }

        .pc-cutout {
          position: relative;
          width: 100%;
          height: 100%;
          border-radius: 0;
          background: transparent;
          box-shadow: none;
          overflow: visible;
        }

        .pc-cutout::before {
          content: none;
        }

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
          box-shadow:
            0 18px 30px rgba(63, 39, 16, .14),
            0 2px 0 rgba(255,255,255,.45) inset;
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

        .pc-polaroid::before {
          top: -12px;
          left: 18px;
          transform: rotate(16deg);
        }

        .pc-polaroid::after {
          bottom: -16px;
          right: 20px;
          transform: rotate(-8deg);
          width: 118px;
        }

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

        .pc-polaroid-caption {
          margin-top: .85rem;
          text-align: center;
        }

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

        .pc-polaroid-left {
          left: 2.8%;
          top: 11.8%;
          transform-origin: center center;
        }

        .pc-polaroid-right {
          right: 3%;
          top: 48.5%;
        }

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

        .pc-social-pill svg {
          width: 18px;
          height: 18px;
        }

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

        .pc-media-sticker svg {
          width: 24px;
          height: 24px;
        }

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

        .pc-polaroid-tape-top {
          top: -16px;
          left: 28px;
          transform: rotate(12deg);
        }

        .pc-polaroid-tape-bottom {
          bottom: -14px;
          left: 52px;
          transform: rotate(-7deg);
          width: 102px;
        }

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

        .pc-content .pc-footer {
          margin-top: auto;
        }

        .pc-content .pc-card-section {
          opacity: 0;
          transform: translateY(24px) scale(.97);
          transition:
            opacity .5s cubic-bezier(.2,.8,.2,1),
            transform .5s cubic-bezier(.2,.8,.2,1),
            box-shadow .3s ease,
            border-color .3s ease;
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

        /* Stagger chip entrance inside visible cards */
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

        /* Stagger timeline note entrance */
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

        .pc-section-label {
          color: #d3121b;
          margin-bottom: .6rem;
        }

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
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 2rem;
          align-items: center;
          padding: 6rem 4vw;
        }

        .pc-who-inner {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 2rem;
          align-items: center;
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        .pc-who-frames {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          position: relative;
          z-index: 2;
        }

        .pc-who-frame {
          position: relative;
          width: 100%;
          max-width: 340px;
          aspect-ratio: 4 / 3;
          cursor: pointer;
          border-radius: 12px;
          overflow: hidden;
          transition: transform .3s ease, box-shadow .3s ease;
          box-shadow: 0 8px 24px rgba(72, 44, 19, .12);
        }

        .pc-who-frame:hover {
          transform: translateY(-3px) rotate(-1deg);
          box-shadow: 0 14px 32px rgba(72, 44, 19, .18);
        }

        .pc-who-frame:nth-child(2) {
          align-self: flex-end;
          transform: rotate(2deg);
        }

        .pc-who-frame:nth-child(2):hover {
          transform: rotate(0deg) translateY(-3px);
        }

        .pc-who-frame-bg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          pointer-events: none;
          z-index: 1;
        }

        .pc-who-frame-photo {
          position: absolute;
          inset: 12%;
          width: 76%;
          height: 76%;
          object-fit: cover;
          border-radius: 8px;
          z-index: 2;
          box-shadow: 0 2px 8px rgba(0,0,0,.15);
        }

        .pc-who-frame-placeholder {
          position: absolute;
          inset: 12%;
          width: 76%;
          height: 76%;
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: rgba(255,255,255,.3);
          backdrop-filter: blur(4px);
          border-radius: 8px;
          border: 2px dashed rgba(211, 18, 27, .3);
          color: rgba(211, 18, 27, .5);
          font-size: .75rem;
          font-weight: 600;
          letter-spacing: .06em;
          transition: background .2s;
        }

        .pc-who-frame-placeholder:hover {
          background: rgba(255,255,255,.5);
        }

        .pc-who-frame-placeholder svg {
          width: 32px;
          height: 32px;
          margin-bottom: .5rem;
          opacity: .6;
        }

        .pc-who-content {
          position: relative;
          z-index: 2;
        }

        .pc-who-section::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, rgba(255,250,241,.7) 0%, rgba(255,250,241,.3) 50%, transparent 70%);
          pointer-events: none;
          z-index: 1;
        }

        .pc-who-section .pc-section-title {
          font-size: clamp(2rem, 5vw, 3.5rem);
        }

        .pc-who-text {
          font-size: .95rem;
          line-height: 1.9;
          color: rgba(39, 26, 18, .72);
          max-width: 52ch;
        }

        /* Staggered reveal for Who I Am inner elements */
        .pc-who-frames,
        .pc-who-content {
          opacity: 0;
          transform: translateY(32px);
          transition: opacity .6s cubic-bezier(.2,.8,.2,1), transform .6s cubic-bezier(.2,.8,.2,1);
        }

        .pc-who-section.visible .pc-who-frames {
          opacity: 1;
          transform: translateY(0);
        }

        .pc-who-section.visible .pc-who-content {
          opacity: 1;
          transform: translateY(0);
          transition-delay: .14s;
        }

        .pc-who-content .pc-section-label,
        .pc-who-content .pc-section-title,
        .pc-who-content .pc-section-rule,
        .pc-who-content .pc-who-text {
          opacity: 0;
          transform: translateY(14px);
          transition: opacity .5s cubic-bezier(.2,.8,.2,1), transform .5s cubic-bezier(.2,.8,.2,1);
        }

        .pc-who-section.visible .pc-who-content .pc-section-label {
          opacity: 1;
          transform: translateY(0);
          transition-delay: .2s;
        }

        .pc-who-section.visible .pc-who-content .pc-section-title {
          opacity: 1;
          transform: translateY(0);
          transition-delay: .28s;
        }

        .pc-who-section.visible .pc-who-content .pc-section-rule {
          opacity: 1;
          transform: translateY(0);
          transition-delay: .36s;
        }

        .pc-who-section.visible .pc-who-content .pc-who-text {
          opacity: 1;
          transform: translateY(0);
          transition-delay: .44s;
        }

        .pc-who-frames .pc-who-frame {
          opacity: 0;
          transform: translateY(20px) scale(.96);
          transition: opacity .5s cubic-bezier(.2,.8,.2,1), transform .5s cubic-bezier(.2,.8,.2,1), box-shadow .3s ease;
        }

        .pc-who-section.visible .pc-who-frames .pc-who-frame {
          opacity: 1;
          transform: translateY(0) scale(1);
        }

        .pc-who-section.visible .pc-who-frames .pc-who-frame:nth-child(1) {
          transition-delay: .04s;
        }

        .pc-who-section.visible .pc-who-frames .pc-who-frame:nth-child(2) {
          transition-delay: .12s;
          transform: translateY(0) scale(1) rotate(2deg);
        }

        @media(max-width:860px){
          .pc-who-section{grid-template-columns:1fr;gap:1.5rem}
          .pc-who-frame{max-width:280px}
          .pc-who-frames{align-items:center}
          .pc-who-frame:nth-child(2){align-self:center}
          .pc-who-section::after{background:linear-gradient(180deg,rgba(255,250,241,.8),rgba(255,250,241,.4))}
        }

        .pc-about-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.4fr) minmax(260px, .9fr);
          gap: 1.5rem;
          align-items: start;
        }

        .pc-text {
          font-size: .98rem;
          line-height: 1.8;
          color: rgba(39, 26, 18, .74);
          max-width: 62ch;
        }

        .pc-stat-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: .8rem;
        }

        .pc-stat {
          background: rgba(210, 18, 27, .05);
          border: 1px solid rgba(210, 18, 27, .08);
          border-radius: 18px;
          padding: 1rem;
          min-height: 110px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .pc-stat-value {
          font-size: 1.55rem;
          font-weight: 800;
          line-height: 1;
          color: #271a12;
        }

        .pc-stat-label {
          color: rgba(39, 26, 18, .46);
          margin-top: .35rem;
        }

        .pc-chip-grid {
          display: flex;
          flex-wrap: wrap;
          gap: .65rem;
        }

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

        .pc-note .pc-mini-label {
          position: static;
          display: block;
          margin-bottom: .65rem;
        }

        .pc-note-title {
          margin: 0;
          font-size: 1.05rem;
          line-height: 1.25;
        }

        .pc-note-desc {
          margin: .55rem 0 0;
          color: rgba(39, 26, 18, .68);
          font-size: .9rem;
          line-height: 1.7;
        }

        .pc-contact-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
          align-items: start;
        }

        .pc-contact-list {
          display: grid;
          gap: .85rem;
        }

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

        .pc-contact-value {
          letter-spacing: .03em;
          font-size: .72rem;
          color: rgba(39, 26, 18, .56);
          margin-top: .2rem;
        }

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

        .pc-footer-note {
          color: rgba(39, 26, 18, .38);
        }

        .pc-reveal {
          opacity: 0;
          transform: translateY(22px);
          transition: opacity .65s cubic-bezier(.2,.8,.2,1), transform .65s cubic-bezier(.2,.8,.2,1);
        }

        .pc-reveal.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .pc-reveal.delay-1 { transition-delay: .08s; }
        .pc-reveal.delay-2 { transition-delay: .16s; }
        .pc-reveal.delay-3 { transition-delay: .24s; }

        .pc-spacer { height: 1px; }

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
          .pc-about-grid,
          .pc-contact-grid {
            grid-template-columns: 1fr;
          }

          .pc-timeline {
            grid-template-columns: 1fr;
          }

          .pc-hero-inner {
            min-height: 820px;
          }

          .pc-polaroid-left {
            left: 2%;
          }

          .pc-polaroid-right {
            right: 2%;
          }
        }

        @media (max-width: 760px) {
          .pc-nav {
            padding: 1rem 1rem;
          }

          .pc-nav-links {
            display: none;
          }

          .pc-hero {
            padding-top: 5.4rem;
            min-height: auto;
          }

          .pc-hero-inner {
            min-height: 900px;
          }

          .pc-title {
            inset: 23% 3% auto;
            font-size: clamp(5.4rem, 21vw, 9.8rem);
          }

          .pc-handle {
            top: .6rem;
            right: .75rem;
            font-size: .76rem;
          }

          .pc-polaroid {
            width: 176px;
            padding: 11px 11px 15px;
          }

          .pc-polaroid-left {
            top: 10.5%;
            left: 0.5%;
          }

          .pc-polaroid-right {
            top: 42%;
            right: 0.5%;
          }

          .pc-center-note {
            width: min(390px, 88vw);
            height: 330px;
            bottom: -8%;
          }

          .pc-mini-label {
            bottom: 8%;
            left: 4%;
            font-size: .72rem;
          }

          .pc-social-strip {
            left: 4%;
            bottom: 5%;
            gap: .5rem;
          }

          .pc-social-pill {
            width: 38px;
            height: 38px;
          }

          .pc-media-sticker {
            width: 46px;
            height: 46px;
          }

          .pc-media-sticker svg {
            width: 20px;
            height: 20px;
          }

          .pc-footer {
            flex-direction: column;
            align-items: flex-start;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          html { scroll-behavior: auto; }
          .pc-reveal,
          .pc-polaroid {
            opacity: 1;
            transform: none;
            animation: none;
          }
        }
      `}</style>

      <div className="pc-page">
        <nav className="pc-nav">
          <div className="pc-brand">{d.profile.name || "PORTFOLIO"}</div>
          <div className="pc-nav-links">
            <a href="#hero">Hero</a>
            <a href="#about">About</a>
            <a href="#timeline">Work</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>

        <main className="pc-shell">
          <section
            id="hero"
            ref={(el) => {
              heroRef.current = el;
              sectionRefs.current[0] = el;
            }}
            data-section={0}
            className="pc-hero pc-reveal"
            style={{
              background: `url(${paperBackground.src}) center/cover no-repeat`,
            }}
          >
            <div className="pc-hero-inner">
              <div className="pc-handle">{activeHandle}</div>
              <div className="pc-title" aria-label="portfolio">
                {"portfolio".split("").map((ch, i) => {
                  const dirs = [
                    { x:-140, y:0, r:-18 },   // p ← trái
                    { x:0, y:-140, r:14 },     // o ↑ trên
                    { x:140, y:0, r:16 },      // r → phải
                    { x:0, y:140, r:-14 },     // t ↓ dưới
                    { x:-120, y:-100, r:-24 }, // f ↗ góc trên-trái
                    { x:120, y:-100, r:22 },   // o ↖ góc trên-phải
                    { x:120, y:100, r:-16 },   // l ↙ góc dưới-phải
                    { x:-120, y:100, r:20 },   // i ↘ góc dưới-trái
                    { x:-140, y:40, r:-12 },   // o ← trái lệch
                  ];
                  return (
                    <span
                      key={`${ch}-${i}`}
                      className="pc-title-letter"
                      style={{
                        transitionDelay: `${i * 55}ms`,
                        "--pc-lx": `${dirs[i].x}px`,
                        "--pc-ly": `${dirs[i].y}px`,
                        "--pc-lr": `${dirs[i].r}deg`,
                      } as React.CSSProperties}
                      aria-hidden="true"
                    >
                      {ch}
                    </span>
                  );
                })}
              </div>

              {mediaIcons.map((icon, index) => (
                <div
                  key={icon}
                  className={`pc-media-sticker pc-media-${icon}`}
                  aria-hidden="true"
                  style={{ opacity: index < 3 ? 1 : 0.9 }}
                >
                  <MediaIcon type={icon} />
                </div>
              ))}

              <Polaroid
                src={leftHeroImage}
                title={d.profile.name.split(" ")[0] || "Photo"}
                subtitle={d.profile.major || "Student life"}
                rotate={-8}
                align="left"
                className="pc-polaroid-left"
              />

              <Polaroid
                src={rightHeroImage}
                title={d.profile.title || "Profile"}
                subtitle={d.profile.location || "Somewhere"}
                rotate={11}
                align="right"
                className="pc-polaroid-right"
              />

              <div className="pc-center-note pc-hero-avatar">
                <div className="pc-cutout">
                  <img src={centerHeroImage} alt={d.profile.name} />
                </div>
              </div>

              <div className="pc-mini-label">{d.profile.name.toUpperCase()}</div>
              <div className="pc-social-strip" aria-label="Social links">
                {socialEntries.map(({ key, href }) => (
                  <a key={key} href={href} target="_blank" rel="noreferrer" className="pc-social-pill" aria-label={key}>
                    <SocialIcon type={key} />
                  </a>
                ))}
              </div>
              <div className="pc-mini-badge">handmade collage</div>
              <div className="pc-marker-note">paper, tape, ink, and a little attitude</div>
            </div>
          </section>

          <section
            id="about"
            ref={(el) => {
              sectionRefs.current[1] = el;
            }}
            data-section={1}
            className="pc-who-section"
          >
            <div className="pc-who-inner">
              <div className="pc-who-frames">
                <div className="pc-who-frame" onClick={() => whoFile1Ref.current?.click()}>
                  <img src="/assets/canva-frame-1.png" alt="" className="pc-who-frame-bg" />
                  {whoPhoto1 ? (
                    <img src={whoPhoto1} alt="" className="pc-who-frame-photo" />
                  ) : (
                    <div className="pc-who-frame-placeholder">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <rect x="3" y="3" width="18" height="18" rx="4" />
                        <circle cx="9" cy="9" r="2" />
                        <path d="M21 15l-5-5L5 21" />
                      </svg>
                      Chọn ảnh
                    </div>
                  )}
                  <input ref={whoFile1Ref} type="file" accept="image/*" style={{ display: "none" }} onChange={handleWhoUpload(setWhoPhoto1)} />
                </div>

                <div className="pc-who-frame" onClick={() => whoFile2Ref.current?.click()}>
                  <img src="/assets/canva-frame-2.png" alt="" className="pc-who-frame-bg" />
                  {whoPhoto2 ? (
                    <img src={whoPhoto2} alt="" className="pc-who-frame-photo" />
                  ) : (
                    <div className="pc-who-frame-placeholder">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <rect x="3" y="3" width="18" height="18" rx="4" />
                        <circle cx="9" cy="9" r="2" />
                        <path d="M21 15l-5-5L5 21" />
                      </svg>
                      Chọn ảnh
                    </div>
                  )}
                  <input ref={whoFile2Ref} type="file" accept="image/*" style={{ display: "none" }} onChange={handleWhoUpload(setWhoPhoto2)} />
                </div>
              </div>

              <div className="pc-who-content">
                <div className="pc-section-label">WHO I AM</div>
                <h2 className="pc-section-title">{d.whoAmI.title}</h2>
                <div className="pc-section-rule" />
                <p className="pc-who-text">{d.whoAmI.text}</p>
              </div>
            </div>
          </section>

          <div
            ref={(el) => {
              sectionRefs.current[2] = el;
            }}
            data-section={2}
            className="pc-content"
          >
            <img ref={decoRef} src="/assets/canva-frame-2.png" alt="" className="pc-content-bg-deco" aria-hidden="true" />
            <section id="skills" className="pc-card-section">
              <div className="pc-section-label">{sections[0].label}</div>
              <h2 className="pc-section-title">{sections[0].title}</h2>
              <div className="pc-section-rule" />
              <p className="pc-text">{sections[0].description}</p>
              <div className="pc-chip-grid" style={{ marginTop: "1.1rem" }}>
                {d.skills.map((skill) => (
                  <span key={skill} className="pc-chip">
                    {skill}
                  </span>
                ))}
              </div>
            </section>

            <section id="timeline" className="pc-card-section">
              <div className="pc-section-label">{sections[1].label}</div>
              <h2 className="pc-section-title">{sections[1].title}</h2>
              <div className="pc-section-rule" />
              <p className="pc-text">{sections[1].description}</p>
              <div className="pc-timeline" style={{ marginTop: "1.1rem" }}>
                {[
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
                ]
                  .slice(0, 3)
                  .map((item, index) => (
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

            <section id="contact" className="pc-card-section">
              <div className="pc-section-label">{sections[2].label}</div>
              <h2 className="pc-section-title">{sections[2].title}</h2>
              <div className="pc-section-rule" />
              <div className="pc-contact-grid">
                <div>
                  <p className="pc-text">{sections[2].description}</p>
                  <div className="pc-chip-grid" style={{ marginBottom: "1rem" }}>
                    {mediaIcons.map((icon) => (
                      <span key={icon} className="pc-chip" style={{ display: "inline-flex", alignItems: "center", gap: ".45rem" }}>
                        <MediaIcon type={icon} />
                        {icon}
                      </span>
                    ))}
                  </div>
                  <div className="pc-social">
                    {socialEntries.map(({ key, href }) => (
                      <a key={key} href={href} target="_blank" rel="noreferrer">
                        <SocialIcon type={key} />
                        <span>{key}</span>
                      </a>
                    ))}
                  </div>
                </div>

                <div className="pc-contact-list">
                  <div className="pc-contact-row">
                    <div className="pc-contact-icon">
                      <SocialIcon type="instagram" />
                    </div>
                    <div>
                      <div className="pc-contact-label">Email</div>
                      <div className="pc-contact-value">{d.profile.email}</div>
                    </div>
                  </div>
                  <div className="pc-contact-row">
                    <div className="pc-contact-icon">
                      <SocialIcon type="tiktok" />
                    </div>
                    <div>
                      <div className="pc-contact-label">Phone</div>
                      <div className="pc-contact-value">{d.profile.phone}</div>
                    </div>
                  </div>
                  <div className="pc-contact-row">
                    <div className="pc-contact-icon">
                      <SocialIcon type="linkedin" />
                    </div>
                    <div>
                      <div className="pc-contact-label">Location</div>
                      <div className="pc-contact-value">{d.profile.location}</div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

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
