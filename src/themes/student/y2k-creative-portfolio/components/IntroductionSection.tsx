"use client";

import { Y2kCreativeData } from "../types";
import { Nav } from "./Shared";

interface IntroductionSectionProps {
  data: Y2kCreativeData;
  sectionRef: React.RefObject<HTMLElement | null>;
}

export function IntroductionSection({ data, sectionRef }: IntroductionSectionProps) {
  const d = data;

  return (
    <section ref={sectionRef} className="y2k-section" id="introduction">
      <div className="y2k-hero-bg" />
      <Nav name={d.profile.name || "Avery Davis"} />

      <div className="y2k-intro-content">
        <h2 className="y2k-intro-title y2k-fade-in">{d.introduction.title}</h2>
        <p className="y2k-intro-desc y2k-fade-in">{d.introduction.description}</p>
        <a href="#education" className="y2k-learn-more y2k-fade-in">
          Learn More
          <span className="y2k-learn-more-arrow">→</span>
        </a>
      </div>

      <div className="y2k-intro-photos">
        <div className="y2k-intro-photo-1 y2k-fade-in">
          {d.introduction.photo1 ? (
            <img src={d.introduction.photo1} alt="" />
          ) : (
            <img src="https://media-public.canva.com/SqB_o/MAEiXpSqB_o/1/s.jpg" alt="" />
          )}
        </div>
        <div className="y2k-intro-photo-2 y2k-fade-in">
          {d.introduction.photo2 ? (
            <img src={d.introduction.photo2} alt="" />
          ) : (
            <img src="https://media-public.canva.com/ikWP8/MAEiXiikWP8/1/s.jpg" alt="" />
          )}
        </div>
      </div>

      <div className="y2k-about-circle-black" style={{ bottom: "30%", right: "30%" }} />
    </section>
  );
}
