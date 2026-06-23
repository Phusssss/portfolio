"use client";

import { useEffect, useRef } from "react";
import { PortfolioProps } from "@/types";
import { Y2kCreativeData, defaultData } from "./types";
import { HeroSection, AboutMeSection, IntroductionSection, EducationSection, WorkExperienceSection, Footer } from "./components";

export function Portfolio({ data }: PortfolioProps) {
  const d: Y2kCreativeData = {
    ...defaultData,
    profile: { ...defaultData.profile, ...(data?.profile || {}) },
    social: { ...defaultData.social, ...(data?.social || {}) },
    heroImages: { ...defaultData.heroImages, ...(data?.heroImages || {}) },
    aboutMe: { ...defaultData.aboutMe, ...(data?.aboutMe || {}) },
    introduction: { ...defaultData.introduction, ...(data?.introduction || {}) },
    educationData: { ...defaultData.educationData, ...(data?.educationData || {}) },
    workExperience: { ...defaultData.workExperience, ...(data?.workExperience || {}) },
    skills: data?.skills ?? defaultData.skills,
    research: data?.research ?? defaultData.research,
    activities: data?.activities ?? defaultData.activities,
    experience: data?.experience ?? defaultData.experience,
  };

  const heroRef = useRef<HTMLElement | null>(null);
  const aboutMeRef = useRef<HTMLElement | null>(null);
  const introRef = useRef<HTMLElement | null>(null);
  const eduRef = useRef<HTMLElement | null>(null);
  const workRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("visible", entry.isIntersecting);
        });
      },
      { threshold: 0.18 }
    );

    [heroRef, aboutMeRef, introRef, eduRef, workRef].forEach((ref) => {
      if (ref.current) observer.observe(ref.current);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Playfair+Display:wght@400;500;600;700;800;900&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }

        .y2k-page {
          min-height: 100vh;
          background: #000;
          color: #fff;
          font-family: 'Inter', system-ui, sans-serif;
          overflow-x: hidden;
        }

        .y2k-section {
          position: relative;
          width: 100vw;
          height: 100vh;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* NAV */
        .y2k-nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 100;
          display: flex;
          align-items: center;
          justify-content: flex-start;
          padding: 2rem 5.6%;
          gap: 0;
        }

        .y2k-nav-brand { font-size: 1rem; font-weight: 600; color: #ffa800; text-transform: uppercase; letter-spacing: .02em; margin-right: auto; }
        .y2k-nav-links { display: flex; gap: 3rem; position: absolute; left: 50%; transform: translateX(-50%); }
        .y2k-nav-links a { color: #fff; text-decoration: none; font-size: 1rem; transition: color .2s; }
        .y2k-nav-links a:hover { color: #ffa800; }

        /* ORANGE PILL & CIRCLE */
        .y2k-orange-pill { position: absolute; top: 7.7%; right: 5.6%; width: 97px; height: 51px; background: #ffa800; border-radius: 50px; z-index: 20; }
        .y2k-orange-circle { position: absolute; width: 31px; height: 31px; background: #000; border-radius: 50%; z-index: 20; top: 8.6%; right: 6.1%; }

        /* HERO */
        .y2k-hero-bg { position: absolute; inset: 0; background: #000; }

        .y2k-hero-content {
          position: relative; z-index: 10; width: 100%; max-width: 1920px; height: 100%;
          padding: 0; display: flex; flex-direction: column; justify-content: center;
        }

        .y2k-hero-title {
          font-family: 'Playfair Display', serif; font-size: clamp(6rem, 15vw, 14.4rem);
          font-weight: 900; color: #fff; text-transform: uppercase; line-height: .85;
          text-shadow: 0 8.65px 64.9px rgba(0,0,0,.6); position: absolute; top: 22.2%; left: 5.6%;
          z-index: 5; white-space: nowrap;
        }

        .y2k-hero-cutout { position: absolute; left: 38.3%; top: 35.6%; width: 24.6vw; max-width: 472px; z-index: 10; }
        .y2k-hero-cutout img { width: 100%; height: auto; }

        .y2k-hero-creative {
          position: absolute; top: 20.3%; left: 40.5%; font-family: 'Playfair Display', serif;
          font-size: clamp(2rem, 5vw, 3.5rem); font-weight: 700; color: #ffa800;
          transform: rotate(-7deg); z-index: 15; text-shadow: 0 1px 4.25px rgba(0,0,0,.325);
        }

        .y2k-hero-subtitle { position: absolute; top: 63.4%; left: 11.1%; font-size: 1rem; color: #fff; z-index: 15; }
        .y2k-hero-author { position: absolute; top: 63.4%; right: 35.4%; font-size: 1rem; color: #fff; z-index: 15; text-align: right; }

        .y2k-hero-bottom { position: absolute; bottom: 12.7%; left: 5.6%; display: flex; align-items: center; gap: 1rem; z-index: 15; }
        .y2k-hero-bottom-icons { display: flex; gap: .5rem; }
        .y2k-icon-btn { width: 43px; height: 43px; border-radius: 50%; background: #fff; display: flex; align-items: center; justify-content: center; border: none; cursor: pointer; transition: transform .2s; }
        .y2k-icon-btn:hover { transform: scale(1.1); }
        .y2k-icon-btn svg { width: 20px; height: 20px; fill: #000; }
        .y2k-hero-website { position: absolute; bottom: 12.9%; right: 29.8%; font-size: 1rem; color: #fff; z-index: 15; }

        /* ABOUT ME */
        .y2k-about-me-content {
          position: relative; z-index: 10; width: 100%; max-width: 1920px; height: 100%;
          padding: 0; display: flex; flex-direction: column; justify-content: center;
        }

        .y2k-about-me-title {
          position: absolute; top: 22.5%; left: 9.3%;
          font-family: 'Playfair Display', serif; font-size: clamp(3rem, 8vw, 7.5rem);
          font-weight: 900; color: #fff; text-transform: uppercase; line-height: .95;
          text-shadow: 0 4.5px 33.75px rgba(0,0,0,.6);
        }

        .y2k-about-me-info {
          position: absolute; top: 50.4%; left: 9.3%; max-width: 600px;
        }

        .y2k-about-me-year { font-size: 1rem; color: #fff; margin-bottom: .5rem; }
        .y2k-about-me-school { font-size: 1.25rem; font-weight: 700; color: #ffa800; margin-bottom: 1rem; }
        .y2k-about-me-desc { font-size: 1rem; color: #fff; line-height: 1.7; margin-bottom: 1.5rem; }

        .y2k-about-me-photo-square {
          position: absolute; left: 49.4%; top: 25%;
          width: 27.2vw; max-width: 522px; z-index: 10;
          border-radius: 11px; overflow: hidden;
        }
        .y2k-about-me-photo-square img { width: 100%; height: auto; display: block; }

        .y2k-about-me-photo-tall {
          position: absolute; left: 80.3%; top: 25%;
          width: 14.1vw; max-width: 271px; z-index: 10;
          border-radius: 22px 22px 0 0; overflow: hidden;
        }
        .y2k-about-me-photo-tall img { width: 100%; height: auto; display: block; }

        .y2k-about-me-orange-pill {
          position: absolute; bottom: 30.1%; left: 9.3%; width: 331px; height: 82px;
          background: #ffa800; border-radius: 50px; z-index: 5;
        }

        .y2k-about-me-black-circle {
          position: absolute; bottom: 29%; left: 22.7%; width: 58px; height: 58px;
          background: #000; border-radius: 50%; z-index: 5;
        }

        .y2k-about-me-arrow {
          position: absolute; bottom: 27.4%; left: 23.6%; font-size: 1.25rem;
          color: #000; z-index: 6; transform: rotate(45deg);
        }

        .y2k-learn-more {
          display: inline-flex; align-items: center; gap: .75rem; background: #ffa800; color: #000;
          padding: .75rem 1.5rem; border-radius: 50px; font-weight: 600; font-size: 1rem;
          text-decoration: none; transition: transform .2s, box-shadow .2s; width: fit-content;
          position: relative; z-index: 10;
        }
        .y2k-learn-more:hover { transform: scale(1.05); box-shadow: 0 4px 20px rgba(255, 168, 0, .4); }
        .y2k-learn-more-arrow { transform: rotate(45deg); }

        .y2k-about-circle-black { position: absolute; width: 58px; height: 58px; background: #000; border-radius: 50%; z-index: 5; }

        /* WORK EXPERIENCE */
        .y2k-work-content {
          position: relative; z-index: 10; width: 100%; max-width: 1920px; height: 100%;
          padding: 0 5.6%; display: flex; flex-direction: column; justify-content: center;
        }

        .y2k-work-title {
          font-family: 'Playfair Display', serif; font-size: clamp(3rem, 8vw, 7.5rem);
          font-weight: 900; color: #fff; text-transform: uppercase; line-height: .95;
          text-shadow: 0 4.5px 33.75px rgba(0,0,0,.6); margin-bottom: 2rem;
        }

        .y2k-work-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
          margin-bottom: 2rem;
        }

        .y2k-work-item {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .y2k-work-item-photo {
          width: 100%;
          aspect-ratio: 4 / 3;
          border-radius: 19px;
          overflow: hidden;
        }

        .y2k-work-item-photo img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .y2k-work-item-info {
          display: flex;
          flex-direction: column;
          gap: .25rem;
        }

        .y2k-work-item-year { font-size: 1rem; color: #fff; }
        .y2k-work-item-company { font-size: 1.125rem; font-weight: 700; color: #ffa800; }
        .y2k-work-item-desc { font-size: .875rem; color: #fff; line-height: 1.6; }

        /* FOOTER */
        .y2k-footer { padding: 2rem 5.6%; display: flex; justify-content: space-between; align-items: center; border-top: 1px solid rgba(255,255,255,.1); }
        .y2k-footer-text { color: rgba(255,255,255,.6); font-size: .875rem; }
        .y2k-footer-links { display: flex; gap: 1.5rem; }
        .y2k-footer-links a { color: rgba(255,255,255,.6); text-decoration: none; font-size: .875rem; transition: color .2s; }
        .y2k-footer-links a:hover { color: #ffa800; }

        /* ANIMATIONS */
        .y2k-fade-in { opacity: 0; transform: translateY(30px); transition: opacity .6s ease, transform .6s ease; }
        .y2k-section.visible .y2k-fade-in { opacity: 1; transform: translateY(0); }
        .y2k-section.visible .y2k-fade-in:nth-child(2) { transition-delay: .1s; }
        .y2k-section.visible .y2k-fade-in:nth-child(3) { transition-delay: .2s; }
        .y2k-section.visible .y2k-fade-in:nth-child(4) { transition-delay: .3s; }

        @media (max-width: 980px) {
          .y2k-hero-title { font-size: clamp(3rem, 12vw, 6rem); top: 25%; }
          .y2k-hero-cutout { width: 40vw; left: 50%; top: 40%; }
          .y2k-hero-creative { left: 20%; font-size: clamp(1.5rem, 4vw, 2.5rem); }
          .y2k-hero-subtitle { top: 70%; left: 5.6%; }
          .y2k-hero-author { top: 70%; right: 5.6%; }
          .y2k-hero-bottom { bottom: 15%; }
          .y2k-hero-website { bottom: 15%; right: 5.6%; }
          .y2k-nav-links { position: static; transform: none; display: none; }
          .y2k-about-me-photo { position: relative; right: auto; top: auto; transform: none; width: 100%; margin-top: 2rem; }
          .y2k-about-me-orange-pill, .y2k-about-me-black-circle, .y2k-about-me-arrow { display: none; }
          .y2k-intro-photos { position: relative; left: auto; top: auto; transform: none; margin-top: 2rem; }
          .y2k-intro-photo-1, .y2k-intro-photo-2 { width: 150px; height: 300px; border-radius: 0 0 75px 75px; }
          .y2k-edu-items { flex-direction: column; gap: 1.5rem; }
          .y2k-edu-photo { position: relative; right: auto; top: auto; transform: none; width: 100%; margin-top: 2rem; border-radius: 20px; }
          .y2k-work-grid { grid-template-columns: 1fr; gap: 1.5rem; }
        }
      `}</style>

      <div className="y2k-page">
        <HeroSection data={d} sectionRef={heroRef} />
        <AboutMeSection data={d} sectionRef={aboutMeRef} />
        <IntroductionSection data={d} sectionRef={introRef} />
        <EducationSection data={d} sectionRef={eduRef} />
        <WorkExperienceSection data={d} sectionRef={workRef} />
        <Footer name={d.profile.name || "Avery Davis"} />
      </div>
    </>
  );
}
