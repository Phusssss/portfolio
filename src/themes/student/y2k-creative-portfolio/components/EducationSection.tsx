"use client";

import { Y2kCreativeData } from "../types";
import { Nav, SearchPlayIcons } from "./Shared";

interface EducationSectionProps {
  data: Y2kCreativeData;
  sectionRef: React.RefObject<HTMLElement | null>;
}

export function EducationSection({ data, sectionRef }: EducationSectionProps) {
  const d = data;

  return (
    <section ref={sectionRef} className="y2k-section" id="education">
      <div className="y2k-hero-bg" />
      <Nav name={d.profile.name || "Avery Davis"} />

      <div className="y2k-edu-content">
        <h2 className="y2k-edu-title y2k-fade-in">{d.educationData.title}</h2>

        <div className="y2k-edu-items">
          {d.educationData.items.map((item, index) => (
            <div key={index} className="y2k-edu-item y2k-fade-in">
              <div className="y2k-edu-item-year">{item.year}</div>
              <div className="y2k-edu-item-school">{item.school}</div>
              <p className="y2k-edu-item-desc">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="y2k-edu-photo y2k-fade-in">
          {d.educationData.photo ? (
            <img src={d.educationData.photo} alt="" />
          ) : (
            <img src="https://media-public.canva.com/a8P5M/MAGLF0a8P5M/1/s2.jpg" alt="" />
          )}
        </div>
      </div>

      <SearchPlayIcons />
      <div className="y2k-hero-website y2k-fade-in">www.reallygreatsite.com</div>
    </section>
  );
}
