"use client";

import { PaperCollageData } from "../types";

interface ProjectSectionProps {
  data: PaperCollageData;
  index: number;
}

export function ProjectSection({ data, index }: ProjectSectionProps) {
  const project = data.projects[index];
  if (!project) return null;

  if (project.layout === "second") {
    return <SecondLayout project={project} />;
  }

  if (project.layout === "third") {
    return <ThirdLayout project={project} />;
  }

  return <FirstLayout project={project} />;
}

function FirstLayout({ project }: { project: PaperCollageData["projects"][0] }) {
  return (
    <section className="pc-project-section">
      <div className="pc-project-bg">
        <img
          src="https://media-public.canva.com/koKpg/MAEe75koKpg/1/s2.jpg"
          alt=""
          className="pc-project-bg-img"
        />
      </div>

      <div className="pc-project-white-card">
        <img
          src="https://media-public.canva.com/Y1_vU/MAEvY7Y1_vU/1/s.png"
          alt=""
          className="pc-project-white-card-img"
        />
      </div>

      <div className="pc-project-photo-container">
        <div className="pc-project-photo-clip">
          {project.image ? (
            <img src={project.image} alt={project.title} className="pc-project-photo-img" />
          ) : (
            <div className="pc-project-photo-placeholder">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="3" y="3" width="18" height="18" rx="4" />
                <circle cx="9" cy="9" r="2" />
                <path d="M21 15l-5-5L5 21" />
              </svg>
              <span>Project Photo</span>
            </div>
          )}
        </div>
      </div>

      <div className="pc-project-deco pc-project-whale">
        <img src="https://media-public.canva.com/GwGOk/MAFEMbGwGOk/1/t.png" alt="" />
      </div>

      <div className="pc-project-deco pc-project-panda">
        <img src="https://media-public.canva.com/K27mo/MAFEMXK27mo/1/t.png" alt="" />
      </div>

      <div className="pc-project-deco pc-project-heart">
        <img src="https://media-public.canva.com/KELUY/MAEvYzKELUY/1/t.png" alt="" />
      </div>

      <div className="pc-project-text-group">
        <p className="pc-project-subtitle">{project.subtitle}</p>
        <p className="pc-project-title">{project.title}</p>
        <p className="pc-project-desc">{project.description}</p>
      </div>
    </section>
  );
}

function SecondLayout({ project }: { project: PaperCollageData["projects"][0] }) {
  return (
    <section className="pc-project-section pc-project-section-2">
      <div className="pc-project-bg">
        <img
          src="https://media-public.canva.com/koKpg/MAEe75koKpg/1/s2.jpg"
          alt=""
          className="pc-project-bg-img"
        />
      </div>

      <div className="pc-project-2-title">
        <span className="pc-project-2-title-text">{project.subtitle} {project.title}</span>
      </div>

      <div className="pc-project-2-desc">
        <p>{project.description}</p>
      </div>

      <div className="pc-project-2-blue-mesh">
        <img
          src="https://media-public.canva.com/_S4vQ/MAEvY4_S4vQ/1/s.png"
          alt=""
        />
      </div>

      <div className="pc-project-2-yellow-memo">
        <img
          src="https://media-public.canva.com/BV2Fs/MAEvY-BV2Fs/1/s.png"
          alt=""
        />
      </div>

      <div className="pc-project-2-polaroid-1">
        <div className="pc-project-photo-clip">
          {project.image ? (
            <img src={project.image} alt="" className="pc-project-photo-img" />
          ) : (
            <div className="pc-project-photo-placeholder">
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

      <div className="pc-project-2-polaroid-2">
        <div className="pc-project-photo-clip">
          {project.image2 ? (
            <img src={project.image2} alt="" className="pc-project-photo-img" />
          ) : (
            <div className="pc-project-photo-placeholder">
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

      <div className="pc-project-2-cutout">
        {project.cutoutImage ? (
          <img src={project.cutoutImage} alt="" />
        ) : (
          <img
            src="https://media-public.canva.com/S3H40/MAGzN9S3H40/1/s.png"
            alt=""
          />
        )}
      </div>

      <div className="pc-project-deco pc-project-2-swan">
        <img src="https://media-public.canva.com/saqas/MAFEMTsaqas/1/t.png" alt="" />
      </div>

      <div className="pc-project-deco pc-project-2-rabbit">
        <img src="https://media-public.canva.com/4Zbuo/MAFEMS4Zbuo/1/t.png" alt="" />
      </div>
    </section>
  );
}

function ThirdLayout({ project }: { project: PaperCollageData["projects"][0] }) {
  return (
    <section className="pc-project-section pc-project-section-3">
      <div className="pc-project-bg">
        <img
          src="https://media-public.canva.com/koKpg/MAEe75koKpg/1/s2.jpg"
          alt=""
          className="pc-project-bg-img"
        />
      </div>

      <div className="pc-project-3-lined-paper">
        <img
          src="https://media-public.canva.com/UiNLQ/MAEvYzUiNLQ/1/s.png"
          alt=""
        />
      </div>

      <div className="pc-project-3-brown-cardboard">
        <img
          src="https://media-public.canva.com/qPBHk/MAEvY-qPBHk/1/s.png"
          alt=""
        />
      </div>

      <div className="pc-project-3-yellow-memo">
        <img
          src="https://media-public.canva.com/BV2Fs/MAEvY-BV2Fs/1/s.png"
          alt=""
        />
      </div>

      <div className="pc-project-3-polaroid-1">
        <div className="pc-project-photo-clip">
          {project.image ? (
            <img src={project.image} alt="" className="pc-project-photo-img" />
          ) : (
            <div className="pc-project-photo-placeholder">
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

      <div className="pc-project-3-polaroid-2">
        <div className="pc-project-photo-clip">
          {project.image2 ? (
            <img src={project.image2} alt="" className="pc-project-photo-img" />
          ) : (
            <div className="pc-project-photo-placeholder">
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

      <div className="pc-project-3-cutout">
        {project.cutoutImage ? (
          <img src={project.cutoutImage} alt="" />
        ) : (
          <img
            src="https://media-public.canva.com/3x8tE/MAFEMX3x8tE/1/s.png"
            alt=""
            style={{ transform: "scaleX(-1)" }}
          />
        )}
      </div>

      <div className="pc-project-deco pc-project-3-blue-washi">
        <img src="https://media-public.canva.com/Z53JU/MAEvY8Z53JU/1/t.png" alt="" />
      </div>

      <div className="pc-project-deco pc-project-3-red-washi">
        <img src="https://media-public.canva.com/dCLBU/MAEvYwdCLBU/1/t.png" alt="" />
      </div>

      <div className="pc-project-3-text-group">
        <p className="pc-project-3-desc">{project.description}</p>
        <p className="pc-project-3-title">{project.subtitle} {project.title}</p>
      </div>
    </section>
  );
}
