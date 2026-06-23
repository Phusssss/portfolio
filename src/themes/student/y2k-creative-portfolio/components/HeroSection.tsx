"use client";

import { Y2kCreativeData } from "../types";
import { Nav, SearchPlayIcons } from "./Shared";

interface HeroSectionProps {
  data: Y2kCreativeData;
  sectionRef: React.RefObject<HTMLElement | null>;
}

export function HeroSection({ data, sectionRef }: HeroSectionProps) {
  const d = data;

  return (
    <section ref={sectionRef} className="y2k-section" id="hero">
      <div className="y2k-hero-bg" />
      <Nav name={d.profile.name || "Avery Davis"} />

      <div className="y2k-hero-content">
        <div className="y2k-hero-title y2k-fade-in">Portfolio</div>

        <div className="y2k-hero-cutout y2k-fade-in">
          {d.heroImages.center ? (
            <img src={d.heroImages.center} alt="" />
          ) : (
            <img src="https://media-public.canva.com/dBKBg/MAE5L1dBKBg/1/s.png" alt="" />
          )}
        </div>

        <div className="y2k-hero-creative y2k-fade-in">Creative</div>
        <div className="y2k-hero-subtitle y2k-fade-in">Creative Portfolio Presentation</div>
        <div className="y2k-hero-author y2k-fade-in">Presented By: {d.profile.name || "Avery Davis"}</div>

        <SearchPlayIcons />
        <div className="y2k-hero-website y2k-fade-in">www.reallygreatsite.com</div>
      </div>
    </section>
  );
}
