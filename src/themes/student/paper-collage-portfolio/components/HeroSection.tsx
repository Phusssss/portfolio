"use client";

import { PaperCollageData } from "../types";
import { SocialIcon, MediaIcon, Polaroid, SocialKey, MediaKey } from "./Shared";
import paperBackground from "../assets/paper-texture.jpg";

interface HeroSectionProps {
  data: PaperCollageData;
  heroRef: React.RefObject<HTMLElement | null>;
  onSectionRef: (el: HTMLElement | null) => void;
  activeHandle: string;
}

export function HeroSection({ data, heroRef, onSectionRef, activeHandle }: HeroSectionProps) {
  const d = data;
  const leftHeroImage = d.heroImages.left || d.profile.avatar || "/assets/images/avatar.jpg";
  const centerHeroImage = d.heroImages.center || d.profile.avatar || "/assets/images/avatar.jpg";
  const rightHeroImage = d.heroImages.right || d.profile.avatar || "/assets/images/avatar.jpg";
  const socialEntries = (["instagram", "tiktok", "youtube", "linkedin", "twitter"] as SocialKey[])
    .filter((key) => Boolean(d.social[key]))
    .map((key) => ({ key, href: d.social[key] }));
  const mediaIcons: MediaKey[] = ["camera", "video", "mic", "megaphone", "broadcast", "calendar"];

  return (
    <section
      id="hero"
      ref={(el) => {
        heroRef.current = el;
        onSectionRef(el);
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
              { x: -140, y: 0, r: -18 },
              { x: 0, y: -140, r: 14 },
              { x: 140, y: 0, r: 16 },
              { x: 0, y: 140, r: -14 },
              { x: -120, y: -100, r: -24 },
              { x: 120, y: -100, r: 22 },
              { x: 120, y: 100, r: -16 },
              { x: -120, y: 100, r: 20 },
              { x: -140, y: 40, r: -12 },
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
  );
}
