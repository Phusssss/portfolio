"use client";

import { useEffect, useRef, useState } from "react";

interface Portrait {
  src: string;
  alt: string;
  position: "left" | "right";
  top: string;
  size: number;
  speed: number;
  rotation: number;
  delay: number;
}

interface FloatingPortraitsProps {
  portraits: Portrait[];
  contained?: boolean;
}

export function FloatingPortraits({ portraits, contained }: FloatingPortraitsProps) {
  const [scrollY, setScrollY] = useState(0);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    let ticking = false;

    function handleScroll() {
      if (!ticking) {
        rafRef.current = requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          ticking = false;
        });
        ticking = true;
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <>
      <style>{`
        .fp-container {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 1;
          overflow: hidden;
        }
        .fp-container-contained {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 1;
          overflow: hidden;
        }
        .fp-portrait {
          position: absolute;
          will-change: transform;
          transition: opacity 0.6s ease;
        }
        .fp-portrait img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 50%;
          filter: grayscale(30%) contrast(1.1);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
          border: 3px solid rgba(255, 255, 255, 0.8);
        }
        .fp-portrait::after {
          content: '';
          position: absolute;
          inset: -4px;
          border-radius: 50%;
          border: 2px solid rgba(155, 30, 33, 0.15);
          pointer-events: none;
        }
        .fp-glow {
          position: absolute;
          width: 200%;
          height: 200%;
          top: -50%;
          left: -50%;
          background: radial-gradient(circle, rgba(155, 30, 33, 0.08) 0%, transparent 70%);
          pointer-events: none;
          animation: fp-pulse 4s ease-in-out infinite;
        }
        @keyframes fp-pulse {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.1); }
        }
        @media (max-width: 768px) {
          .fp-portrait {
            opacity: 0.3 !important;
            transform: scale(0.6) !important;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .fp-portrait {
            transform: none !important;
          }
          .fp-glow {
            animation: none;
          }
        }
      `}</style>

      <div className={contained ? "fp-container-contained" : "fp-container"}>
        {portraits.map((p, i) => {
          const parallaxOffset = scrollY * p.speed;
          const opacity = Math.max(0, Math.min(1, 1 - (scrollY / 3000) * 0.7));
          const scale = 1 + Math.sin(scrollY * 0.002 + p.delay) * 0.05;

          return (
            <div
              key={i}
              className="fp-portrait"
              style={{
                [p.position]: p.position === "left" ? "-20px" : "-20px",
                top: p.top,
                width: `${p.size}px`,
                height: `${p.size}px`,
                transform: `translateY(${parallaxOffset}px) rotate(${p.rotation + scrollY * 0.02}deg) scale(${scale})`,
                opacity,
              }}
            >
              <div className="fp-glow" />
              <img src={p.src} alt={p.alt} loading="lazy" />
            </div>
          );
        })}
      </div>
    </>
  );
}

export const defaultPortraits: Portrait[] = [
  {
    src: "/assets/images/portrait-1.png",
    alt: "Sinh viên 1",
    position: "left",
    top: "15%",
    size: 120,
    speed: -0.15,
    rotation: -8,
    delay: 0,
  },
  {
    src: "/assets/images/portrait-2.png",
    alt: "Sinh viên 2",
    position: "right",
    top: "25%",
    size: 100,
    speed: 0.1,
    rotation: 12,
    delay: 1,
  },
  {
    src: "/assets/images/portrait-3.png",
    alt: "Sinh viên 3",
    position: "left",
    top: "55%",
    size: 90,
    speed: -0.08,
    rotation: -5,
    delay: 2,
  },
  {
    src: "/assets/images/portrait-4.png",
    alt: "Sinh viên 4",
    position: "right",
    top: "65%",
    size: 110,
    speed: 0.12,
    rotation: 8,
    delay: 3,
  },
  {
    src: "/assets/images/portrait-5.png",
    alt: "Sinh viên 5",
    position: "left",
    top: "85%",
    size: 85,
    speed: -0.1,
    rotation: -10,
    delay: 4,
  },
  {
    src: "/assets/images/portrait-6.png",
    alt: "Sinh viên 6",
    position: "right",
    top: "90%",
    size: 95,
    speed: 0.08,
    rotation: 6,
    delay: 5,
  },
];
