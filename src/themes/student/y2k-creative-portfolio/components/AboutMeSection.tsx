"use client";

import { Y2kCreativeData } from "../types";
import { Nav } from "./Shared";

interface AboutMeSectionProps {
  data: Y2kCreativeData;
  sectionRef: React.RefObject<HTMLElement | null>;
}

export function AboutMeSection({ data, sectionRef }: AboutMeSectionProps) {
  const d = data;

  return (
    <section ref={sectionRef} className="y2k-section" id="about-me">
      <div className="y2k-hero-bg" />
      <Nav name={d.profile.name || "Avery Davis"} />

      <div className="y2k-about-me-content">
        <h2 className="y2k-about-me-title y2k-fade-in">{d.aboutMe.title}</h2>

        <div className="y2k-about-me-info y2k-fade-in">
          <div className="y2k-about-me-year">{d.aboutMe.year}</div>
          <div className="y2k-about-me-school">{d.aboutMe.school}</div>
          <p className="y2k-about-me-desc">{d.aboutMe.description}</p>
        </div>

        <a href="#introduction" className="y2k-learn-more y2k-fade-in">
          Learn More
          <span className="y2k-learn-more-arrow">→</span>
        </a>

        <div className="y2k-about-me-photo-square y2k-fade-in">
          {d.aboutMe.photo ? (
            <img src={d.aboutMe.photo} alt="" />
          ) : (
            <img src="https://media-public.canva.com/R90_4/MAEiXtR90_4/1/s.jpg" alt="" />
          )}
        </div>

        <div className="y2k-about-me-photo-tall y2k-fade-in">
          {d.aboutMe.photo2 ? (
            <img src={d.aboutMe.photo2} alt="" />
          ) : (
            <img src="https://media-public.canva.com/ISeXY/MAEiXrISeXY/1/s.jpg" alt="" />
          )}
        </div>

        <div className="y2k-about-me-orange-pill" />
        <div className="y2k-about-me-black-circle" />
        <div className="y2k-about-me-arrow">→</div>
      </div>
    </section>
  );
}
