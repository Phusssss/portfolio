"use client";

import { PaperCollageData } from "../types";

interface WhoAmISectionProps {
  data: PaperCollageData;
  onSectionRef: (el: HTMLElement | null) => void;
}

export function WhoAmISection({ data, onSectionRef }: WhoAmISectionProps) {
  const d = data;

  return (
    <section
      id="about"
      ref={onSectionRef}
      data-section={1}
      className="pc-who-section"
    >
      <div className="pc-who-inner">
        <div className="pc-who-content">
          <h2 className="pc-who-title">{d.whoAmI.title || "who i am"}</h2>
          <p className="pc-who-text">{d.whoAmI.text}</p>
        </div>

        <div className="pc-who-photos">
          <div className="pc-who-doodle">
            <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="40" cy="40" r="36" fill="#f5e6c8" stroke="#5a4200" strokeWidth="2"/>
              <circle cx="28" cy="34" r="4" fill="#5a4200"/>
              <circle cx="52" cy="34" r="4" fill="#5a4200"/>
              <ellipse cx="40" cy="46" rx="8" ry="6" fill="#5a4200"/>
              <circle cx="40" cy="44" r="2" fill="#f5e6c8"/>
            </svg>
          </div>

          <div className="pc-who-torn-paper pc-who-torn-green">
            <div className="pc-who-polaroid">
              {d.whoAmI.photo1 ? (
                <img src={d.whoAmI.photo1} alt="" className="pc-who-polaroid-img" />
              ) : (
                <div className="pc-who-polaroid-placeholder">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="3" y="3" width="18" height="18" rx="4" />
                    <circle cx="9" cy="9" r="2" />
                    <path d="M21 15l-5-5L5 21" />
                  </svg>
                  <span>Photo 1</span>
                </div>
              )}
            </div>
          </div>

          <div className="pc-who-torn-paper pc-who-torn-chevron">
            <div className="pc-who-polaroid">
              {d.whoAmI.photo2 ? (
                <img src={d.whoAmI.photo2} alt="" className="pc-who-polaroid-img" />
              ) : (
                <div className="pc-who-polaroid-placeholder">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="3" y="3" width="18" height="18" rx="4" />
                    <circle cx="9" cy="9" r="2" />
                    <path d="M21 15l-5-5L5 21" />
                  </svg>
                  <span>Photo 2</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
