"use client";

import { Y2kCreativeData } from "../types";
import { Nav, SearchPlayIcons } from "./Shared";

interface WorkExperienceSectionProps {
  data: Y2kCreativeData;
  sectionRef: React.RefObject<HTMLElement | null>;
}

const defaultPhotos = [
  "https://media-public.canva.com/FlTso/MAGLF5FlTso/1/s.jpg",
  "https://media-public.canva.com/JO9bQ/MAE2YOJO9bQ/1/t.jpg",
  "https://media-public.canva.com/a8P5M/MAGLF0a8P5M/1/s2.jpg",
];

export function WorkExperienceSection({ data, sectionRef }: WorkExperienceSectionProps) {
  const d = data;

  return (
    <section ref={sectionRef} className="y2k-section" id="work-experience">
      <div className="y2k-hero-bg" />
      <Nav name={d.profile.name || "Avery Davis"} />

      <div className="y2k-work-content">
        <h2 className="y2k-work-title y2k-fade-in">{d.workExperience.title}</h2>

        <div className="y2k-work-grid">
          {d.workExperience.items.map((item, index) => (
            <div key={index} className="y2k-work-item y2k-fade-in">
              <div className="y2k-work-item-photo">
                {item.photo ? (
                  <img src={item.photo} alt="" />
                ) : (
                  <img src={defaultPhotos[index % defaultPhotos.length]} alt="" />
                )}
              </div>
              <div className="y2k-work-item-info">
                <div className="y2k-work-item-year">{item.year}</div>
                <div className="y2k-work-item-company">{item.company}</div>
                <p className="y2k-work-item-desc">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <SearchPlayIcons />
      <div className="y2k-hero-website y2k-fade-in">www.reallygreatsite.com</div>
    </section>
  );
}
