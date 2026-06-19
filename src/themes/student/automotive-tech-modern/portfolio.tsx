"use client";

import { useRef, useEffect, useState } from "react";
import { AutomotiveTechData, defaultData } from "./types";
import { PortfolioProps } from "@/types";

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
}

function TechnicalDiagram({ type }: { type: "bms" | "adas" | "obd" }) {
  if (type === "bms") {
    return (
      <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
        <defs>
          <pattern id="grid-bms" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1a1a1f" strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width="400" height="300" fill="#0a0a0c"/>
        <rect width="400" height="300" fill="url(#grid-bms)"/>
        
        {/* Battery Pack */}
        <rect x="40" y="60" width="320" height="180" rx="8" stroke="#2a2a30" strokeWidth="1" fill="none"/>
        <text x="50" y="50" fill="#4a4a52" fontSize="10" fontFamily="JetBrains Mono">BATTERY PACK ASSEMBLY</text>
        
        {/* Individual Cells */}
        {[0,1,2,3,4,5,6,7].map(i => (
          <g key={i}>
            <rect x={60 + i * 38} y={90} width="32" height="80" rx="2" stroke="#3a3a42" strokeWidth="0.5" fill="#121215"/>
            <rect x={64 + i * 38} y={95} width="24" height="8" fill="#dc2626" opacity="0.6"/>
            <rect x={64 + i * 38} y={108} width="24" height="8" fill="#dc2626" opacity="0.4"/>
            <rect x={64 + i * 38} y={121} width="24" height="8" fill="#dc2626" opacity="0.3"/>
            <text x={76 + i * 38} y={150} fill="#5a5a62" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono">C{i+1}</text>
            <text x={76 + i * 38} y={162} fill="#dc2626" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono">{(3.2 + Math.sin(i) * 0.3).toFixed(2)}V</text>
          </g>
        ))}
        
        {/* Connection Lines */}
        <path d="M 92 130 L 130 130" stroke="#3a3a42" strokeWidth="0.5" strokeDasharray="4 2"/>
        <path d="M 168 130 L 206 130" stroke="#3a3a42" strokeWidth="0.5" strokeDasharray="4 2"/>
        <path d="M 244 130 L 282 130" stroke="#3a3a42" strokeWidth="0.5" strokeDasharray="4 2"/>
        
        {/* BMS Controller */}
        <rect x="120" y="200" width="160" height="50" rx="4" stroke="#dc2626" strokeWidth="1" fill="#121215"/>
        <text x="200" y="222" fill="#fafafa" fontSize="10" textAnchor="middle" fontFamily="JetBrains Mono">BMS CONTROLLER</text>
        <text x="200" y="238" fill="#5a5a62" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono">STM32F407</text>
        
        {/* Data Lines */}
        <path d="M 100 170 L 140 200" stroke="#dc2626" strokeWidth="0.5" opacity="0.5"/>
        <path d="M 200 170 L 200 200" stroke="#dc2626" strokeWidth="0.5" opacity="0.5"/>
        <path d="M 300 170 L 260 200" stroke="#dc2626" strokeWidth="0.5" opacity="0.5"/>
        
        {/* Status Indicators */}
        <circle cx="50" y="220" r="4" fill="#22c55e" opacity="0.8"/>
        <text x="60" y="223" fill="#5a5a62" fontSize="7" fontFamily="JetBrains Mono">NOMINAL</text>
        
        {/* Temperature Sensors */}
        {[0,1,2].map(i => (
          <g key={`temp-${i}`}>
            <rect x={290 + i * 35} y={70} width="30" height="20" rx="2" stroke="#3a3a42" strokeWidth="0.5" fill="#121215"/>
            <text x={305 + i * 35} y={83} fill="#f59e0b" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono">{(28 + i * 2).toFixed(0)}°C</text>
          </g>
        ))}
      </svg>
    );
  }

  if (type === "adas") {
    return (
      <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
        <defs>
          <pattern id="grid-adas" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1a1a1f" strokeWidth="0.5"/>
          </pattern>
          <radialGradient id="radar-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#dc2626" stopOpacity="0.3"/>
            <stop offset="100%" stopColor="#dc2626" stopOpacity="0"/>
          </radialGradient>
        </defs>
        <rect width="400" height="300" fill="#0a0a0c"/>
        <rect width="400" height="300" fill="url(#grid-adas)"/>
        
        <text x="20" y="30" fill="#4a4a52" fontSize="10" fontFamily="JetBrains Mono">ADAS SENSOR FUSION</text>
        
        {/* Radar Rings */}
        {[60, 90, 120, 150].map(r => (
          <circle key={r} cx="200" cy="180" r={r} stroke="#2a2a30" strokeWidth="0.5" fill="none" strokeDasharray="4 4"/>
        ))}
        
        {/* Radar Sweep */}
        <path d="M 200 180 L 200 30 A 150 150 0 0 1 320 100 Z" fill="url(#radar-glow)"/>
        <path d="M 200 180 L 200 30" stroke="#dc2626" strokeWidth="1" opacity="0.6"/>
        
        {/* Detected Objects */}
        {[
          { x: 150, y: 80, label: "VEHICLE", dist: "45m" },
          { x: 280, y: 120, label: "PEDESTRIAN", dist: "28m" },
          { x: 120, y: 140, label: "CYCLIST", dist: "62m" },
        ].map((obj, i) => (
          <g key={i}>
            <rect x={obj.x - 3} y={obj.y - 3} width="6" height="6" fill="#dc2626"/>
            <rect x={obj.x - 15} y={obj.y - 20} width="30" height="12" rx="2" fill="#121215" stroke="#3a3a42" strokeWidth="0.5"/>
            <text x={obj.x} y={obj.y - 12} fill="#fafafa" fontSize="6" textAnchor="middle" fontFamily="JetBrains Mono">{obj.label}</text>
            <text x={obj.x} y={obj.y - 4} fill="#dc2626" fontSize="6" textAnchor="middle" fontFamily="JetBrains Mono">{obj.dist}</text>
          </g>
        ))}
        
        {/* Camera Feed Box */}
        <rect x="260" y="200" width="120" height="80" rx="4" stroke="#3a3a42" strokeWidth="1" fill="#0f0f12"/>
        <text x="270" y="215" fill="#5a5a62" fontSize="7" fontFamily="JetBrains Mono">CAMERA FEED</text>
        <rect x="270" y="220" width="100" height="50" rx="2" fill="#151518" stroke="#2a2a30" strokeWidth="0.5"/>
        <text x="320" y="250" fill="#3a3a42" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono">60 FPS</text>
        
        {/* Vehicle Outline */}
        <path d="M 185 180 L 175 200 L 175 210 L 225 210 L 225 200 L 215 180 Z" stroke="#3a3a42" strokeWidth="1" fill="none"/>
        <circle cx="180" cy="205" r="5" stroke="#3a3a42" strokeWidth="0.5" fill="none"/>
        <circle cx="220" cy="205" r="5" stroke="#3a3a42" strokeWidth="0.5" fill="none"/>
        
        {/* Sensor Labels */}
        <text x="200" y="225" fill="#5a5a62" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono">EGO VEHICLE</text>
        
        {/* Data Overlay */}
        <rect x="20" y="240" width="100" height="50" rx="4" fill="#121215" stroke="#2a2a30" strokeWidth="0.5"/>
        <text x="30" y="255" fill="#5a5a62" fontSize="7" fontFamily="JetBrains Mono">LIDAR</text>
        <text x="30" y="270" fill="#22c55e" fontSize="9" fontFamily="JetBrains Mono">ACTIVE</text>
        <text x="30" y="282" fill="#5a5a62" fontSize="7" fontFamily="JetBrains Mono">128 CH | 20Hz</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
      <defs>
        <pattern id="grid-obd" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1a1a1f" strokeWidth="0.5"/>
        </pattern>
      </defs>
      <rect width="400" height="300" fill="#0a0a0c"/>
      <rect width="400" height="300" fill="url(#grid-obd)"/>
      
      <text x="20" y="30" fill="#4a4a52" fontSize="10" fontFamily="JetBrains Mono">OBD-II DIAGNOSTIC INTERFACE</text>
      
      {/* ECU Diagram */}
      <rect x="140" y="50" width="120" height="80" rx="4" stroke="#3a3a42" strokeWidth="1" fill="#121215"/>
      <text x="200" y="75" fill="#fafafa" fontSize="10" textAnchor="middle" fontFamily="JetBrains Mono">ECU</text>
      <text x="200" y="90" fill="#5a5a62" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono">ENGINE CTRL</text>
      <text x="200" y="102" fill="#dc2626" fontSize="8" textAnchor="middle" fontFamily="JetBrains Mono">DTC: P0301</text>
      
      {/* CAN Bus Lines */}
      <path d="M 140 90 L 60 90 L 60 150 L 140 150" stroke="#dc2626" strokeWidth="1.5" fill="none"/>
      <path d="M 260 90 L 340 90 L 340 150 L 260 150" stroke="#dc2626" strokeWidth="1.5" fill="none"/>
      
      <text x="60" y="85" fill="#5a5a62" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono">CAN-H</text>
      <text x="340" y="85" fill="#5a5a62" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono">CAN-L</text>
      
      {/* OBD Port */}
      <rect x="150" y="160" width="100" height="60" rx="4" stroke="#dc2626" strokeWidth="1" fill="#121215"/>
      <text x="200" y="185" fill="#fafafa" fontSize="10" textAnchor="middle" fontFamily="JetBrains Mono">OBD-II</text>
      <text x="200" y="200" fill="#5a5a62" fontSize="7" textAnchor="middle" fontFamily="JetBrains Mono">16-PIN PORT</text>
      
      {/* Pin Connections */}
      {[0,1,2,3,4,5].map(i => (
        <rect key={i} x={160 + i * 13} y={220} width="8" height="12" fill={i === 6 || i === 14 ? "#dc2626" : "#2a2a30"}/>
      ))}
      
      {/* Data Stream */}
      <rect x="20" y="240" width="360" height="50" rx="4" fill="#121215" stroke="#2a2a30" strokeWidth="0.5"/>
      <text x="30" y="258" fill="#5a5a62" fontSize="7" fontFamily="JetBrains Mono">DATA STREAM:</text>
      <text x="30" y="275" fill="#22c55e" fontSize="8" fontFamily="JetBrains Mono">
        RPM: 2847 | MAP: 45kPa | coolant: 89°C | throttle: 12%
      </text>
      
      {/* Status Indicators */}
      <circle cx="350" cy="260" r="4" fill="#22c55e"/>
      <circle cx="350" cy="275" r="4" fill="#dc2626"/>
    </svg>
  );
}

export function Portfolio({ data }: PortfolioProps) {
  const d: AutomotiveTechData = {
    profile: { ...defaultData.profile, ...(data?.profile || {}) },
    skills: data?.skills ?? defaultData.skills,
    certifications: data?.certifications ?? defaultData.certifications,
    projects: data?.projects ?? defaultData.projects,
    experience: data?.experience ?? defaultData.experience,
    education: data?.education ?? defaultData.education,
    social: { ...defaultData.social, ...(data?.social || {}) },
  };

  const [activeSection, setActiveSection] = useState("hero");
  const hero = useInView(0.1);
  const skills = useInView(0.1);
  const projects = useInView(0.1);
  const experience = useInView(0.1);
  const contact = useInView(0.1);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "skills", "projects", "experience", "contact"];
      const scrollY = window.scrollY + window.innerHeight / 3;
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const bottom = top + el.offsetHeight;
          if (scrollY >= top && scrollY < bottom) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const diagramTypes: Array<"bms" | "adas" | "obd"> = ["bms", "adas", "obd"];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }
        
        .at-wrapper {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          background: #0c0c0e;
          color: #e4e4e7;
          min-height: 100vh;
          overflow-x: hidden;
        }

        /* Nav */
        .at-nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 52px;
          background: rgba(12, 12, 14, 0.92);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid #1e1e22;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 2rem;
          z-index: 100;
        }

        .at-nav-logo {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.75rem;
          font-weight: 600;
          color: #fafafa;
          letter-spacing: 0.1em;
        }

        .at-nav-logo span { color: #dc2626; }

        .at-nav-links {
          display: flex;
          gap: 2rem;
        }

        .at-nav-link {
          font-size: 0.6875rem;
          font-weight: 500;
          color: #52525b;
          text-decoration: none;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          transition: color 0.2s;
          cursor: pointer;
        }

        .at-nav-link:hover, .at-nav-link.active { color: #fafafa; }

        .at-nav-link.active::after {
          content: '';
          display: block;
          width: 12px;
          height: 2px;
          background: #dc2626;
          margin-top: 4px;
        }

        /* Sections */
        .at-section {
          min-height: 100vh;
          padding: 100px 2rem 4rem;
          position: relative;
        }

        .at-container {
          max-width: 1100px;
          margin: 0 auto;
        }

        .at-label {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.625rem;
          font-weight: 500;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #dc2626;
          margin-bottom: 0.5rem;
        }

        .at-heading {
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 800;
          line-height: 1.1;
          color: #fafafa;
          letter-spacing: -0.02em;
        }

        .at-divider {
          width: 40px;
          height: 2px;
          background: #27272a;
          margin: 1.25rem 0;
        }

        .at-text {
          font-size: 0.9375rem;
          line-height: 1.7;
          color: #a1a1aa;
        }

        /* Hero */
        .at-hero {
          display: grid;
          grid-template-columns: 1fr 340px;
          gap: 4rem;
          align-items: center;
          min-height: calc(100vh - 100px);
        }

        .at-hero-content { position: relative; }

        .at-hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.375rem 0.75rem;
          background: #18181b;
          border: 1px solid #27272a;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.625rem;
          color: #71717a;
          margin-bottom: 1.5rem;
        }

        .at-hero-badge::before {
          content: '';
          width: 6px;
          height: 6px;
          background: #22c55e;
          border-radius: 50%;
        }

        .at-hero-name {
          font-size: clamp(3rem, 6vw, 4.5rem);
          font-weight: 800;
          line-height: 1;
          letter-spacing: -0.03em;
          color: #fafafa;
          margin-bottom: 0.75rem;
        }

        .at-hero-name span {
          display: block;
          color: #dc2626;
          font-size: 0.5em;
          font-weight: 500;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          margin-top: 0.5rem;
        }

        .at-hero-rule {
          width: 100%;
          height: 1px;
          background: #1e1e22;
          margin: 1.5rem 0;
          position: relative;
        }

        .at-hero-rule::after {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          width: 60px;
          height: 100%;
          background: #dc2626;
        }

        .at-hero-bio {
          font-size: 1rem;
          line-height: 1.7;
          color: #71717a;
          max-width: 500px;
        }

        .at-hero-stats {
          display: flex;
          gap: 2.5rem;
          margin-top: 2rem;
          padding-top: 1.5rem;
          border-top: 1px solid #1e1e22;
        }

        .at-stat {
          text-align: left;
        }

        .at-stat-value {
          font-family: 'JetBrains Mono', monospace;
          font-size: 1.75rem;
          font-weight: 600;
          color: #fafafa;
          line-height: 1;
        }

        .at-stat-label {
          font-size: 0.6875rem;
          color: #52525b;
          margin-top: 0.25rem;
        }

        .at-hero-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
          margin-top: 1.5rem;
          font-size: 0.8125rem;
          color: #52525b;
        }

        .at-hero-meta-item {
          display: flex;
          align-items: center;
          gap: 0.375rem;
        }

        .at-hero-meta-item svg {
          width: 14px;
          height: 14px;
          color: #3f3f46;
        }

        /* Avatar Card */
        .at-avatar-card {
          width: 340px;
          height: 420px;
          background: #141416;
          border: 1px solid #1e1e22;
          position: relative;
          display: flex;
          flex-direction: column;
        }

        .at-avatar-header {
          height: 100px;
          background: linear-gradient(135deg, #1a1a1f 0%, #0f0f12 100%);
          position: relative;
          border-bottom: 1px solid #1e1e22;
        }

        .at-avatar-header::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 24px;
          width: 80px;
          height: 80px;
          background: #0c0c0e;
          border: 4px solid #141416;
          border-radius: 50%;
          transform: translateY(50%);
        }

        .at-avatar-stripe {
          position: absolute;
          top: 0;
          right: 0;
          width: 4px;
          height: 100%;
          background: #dc2626;
        }

        .at-avatar-pattern {
          position: absolute;
          inset: 0;
          opacity: 0.03;
          overflow: hidden;
        }

        .at-avatar-body {
          flex: 1;
          padding: 3rem 1.5rem 1.5rem;
          display: flex;
          flex-direction: column;
        }

        .at-avatar-initial {
          position: absolute;
          top: 60px;
          left: 24px;
          width: 80px;
          height: 80px;
          background: #dc2626;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'JetBrains Mono', monospace;
          font-size: 2rem;
          font-weight: 600;
          color: #fff;
          z-index: 1;
        }

        .at-avatar-name {
          font-size: 1.25rem;
          font-weight: 700;
          color: #fafafa;
        }

        .at-avatar-role {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.6875rem;
          color: #52525b;
          margin-top: 0.25rem;
        }

        .at-avatar-info {
          margin-top: 1rem;
          padding-top: 1rem;
          border-top: 1px solid #1e1e22;
        }

        .at-avatar-row {
          display: flex;
          justify-content: space-between;
          padding: 0.5rem 0;
          font-size: 0.75rem;
        }

        .at-avatar-row:not(:last-child) {
          border-bottom: 1px solid #18181b;
        }

        .at-avatar-row-label {
          color: #52525b;
        }

        .at-avatar-row-value {
          color: #a1a1aa;
          font-family: 'JetBrains Mono', monospace;
        }

        .at-avatar-barcode {
          display: flex;
          gap: 1px;
          margin-top: auto;
          padding-top: 1rem;
        }

        .at-avatar-barcode div {
          width: 2px;
          background: #27272a;
        }

        /* Skills */
        .at-skills-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1px;
          background: #1e1e22;
          margin-top: 1.5rem;
        }

        .at-skill-card {
          padding: 1.25rem;
          background: #0c0c0e;
          transition: background 0.2s;
          cursor: default;
        }

        .at-skill-card:hover {
          background: #141416;
        }

        .at-skill-name {
          font-size: 0.875rem;
          font-weight: 500;
          color: #e4e4e7;
        }

        .at-skill-category {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.5625rem;
          color: #3f3f46;
          margin-top: 0.25rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .at-skill-bar {
          height: 2px;
          background: #1e1e22;
          margin-top: 0.75rem;
        }

        .at-skill-bar-fill {
          height: 100%;
          background: #dc2626;
          width: 0;
          transition: width 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .at-skill-card.visible .at-skill-bar-fill {
          width: var(--level, 75%);
        }

        /* Certifications */
        .at-certs-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1px;
          background: #1e1e22;
          margin-top: 1.5rem;
        }

        .at-cert-card {
          padding: 1.25rem;
          background: #0c0c0e;
          transition: background 0.2s;
        }

        .at-cert-card:hover {
          background: #141416;
        }

        .at-cert-icon {
          width: 36px;
          height: 36px;
          background: #18181b;
          border: 1px solid #27272a;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 0.75rem;
        }

        .at-cert-icon svg {
          width: 18px;
          height: 18px;
          color: #dc2626;
        }

        .at-cert-name {
          font-size: 0.875rem;
          font-weight: 600;
          color: #fafafa;
        }

        .at-cert-issuer {
          font-size: 0.6875rem;
          color: #52525b;
          margin-top: 0.25rem;
        }

        .at-cert-date {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.625rem;
          color: #3f3f46;
          margin-top: 0.5rem;
        }

        /* Projects */
        .at-projects-grid {
          display: flex;
          flex-direction: column;
          gap: 1px;
          background: #1e1e22;
          margin-top: 1.5rem;
        }

        .at-project-card {
          display: grid;
          grid-template-columns: 1fr 1fr;
          background: #0c0c0e;
          transition: background 0.2s;
        }

        .at-project-card:hover {
          background: #101012;
        }

        .at-project-visual {
          position: relative;
          min-height: 320px;
          overflow: hidden;
        }

        .at-project-number {
          position: absolute;
          top: 1rem;
          left: 1rem;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.625rem;
          color: #3f3f46;
          z-index: 1;
        }

        .at-project-category {
          position: absolute;
          top: 1rem;
          right: 1rem;
          padding: 0.25rem 0.5rem;
          background: #dc2626;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.5625rem;
          font-weight: 500;
          color: #fff;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          z-index: 1;
        }

        .at-project-content {
          padding: 2rem;
          display: flex;
          flex-direction: column;
        }

        .at-project-name {
          font-size: 1.25rem;
          font-weight: 700;
          color: #fafafa;
          margin-bottom: 0.5rem;
        }

        .at-project-desc {
          font-size: 0.875rem;
          line-height: 1.6;
          color: #71717a;
          margin-bottom: 1rem;
        }

        .at-project-tech {
          display: flex;
          flex-wrap: wrap;
          gap: 0.375rem;
          margin-bottom: 1rem;
        }

        .at-project-tech span {
          padding: 0.25rem 0.5rem;
          background: #18181b;
          border: 1px solid #27272a;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.5625rem;
          color: #71717a;
        }

        .at-project-highlights {
          list-style: none;
          margin-top: auto;
        }

        .at-project-highlights li {
          font-size: 0.75rem;
          color: #52525b;
          padding: 0.375rem 0;
          padding-left: 1rem;
          position: relative;
          border-bottom: 1px solid #18181b;
        }

        .at-project-highlights li::before {
          content: '';
          position: absolute;
          left: 0;
          top: 50%;
          width: 4px;
          height: 4px;
          background: #dc2626;
          transform: translateY(-50%);
        }

        /* Experience */
        .at-exp-grid {
          display: grid;
          grid-template-columns: 200px 1fr;
          gap: 3rem;
          margin-top: 1.5rem;
        }

        .at-exp-sidebar {
          position: sticky;
          top: 100px;
          align-self: start;
        }

        .at-exp-count {
          font-family: 'JetBrains Mono', monospace;
          font-size: 3rem;
          font-weight: 600;
          color: #27272a;
          line-height: 1;
        }

        .at-exp-count span {
          color: #dc2626;
          font-size: 0.5em;
        }

        .at-exp-list {
          display: flex;
          flex-direction: column;
          gap: 1px;
          background: #1e1e22;
        }

        .at-exp-item {
          padding: 1.5rem;
          background: #0c0c0e;
          display: grid;
          grid-template-columns: 140px 1fr;
          gap: 1.5rem;
          transition: background 0.2s;
        }

        .at-exp-item:hover {
          background: #141416;
        }

        .at-exp-duration {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.6875rem;
          color: #52525b;
        }

        .at-exp-position {
          font-size: 1rem;
          font-weight: 600;
          color: #fafafa;
        }

        .at-exp-company {
          font-size: 0.8125rem;
          color: #dc2626;
          margin-top: 0.125rem;
        }

        .at-exp-desc {
          font-size: 0.8125rem;
          line-height: 1.6;
          color: #71717a;
          margin-top: 0.5rem;
        }

        .at-exp-achievements {
          list-style: none;
          margin-top: 0.75rem;
        }

        .at-exp-achievements li {
          font-size: 0.75rem;
          color: #52525b;
          padding: 0.25rem 0;
          padding-left: 1rem;
          position: relative;
        }

        .at-exp-achievements li::before {
          content: '→';
          position: absolute;
          left: 0;
          color: #3f3f46;
          font-size: 0.625rem;
        }

        /* Contact */
        .at-contact-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1px;
          background: #1e1e22;
          margin-top: 1.5rem;
        }

        .at-contact-card {
          padding: 2rem;
          background: #0c0c0e;
        }

        .at-contact-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem 0;
          border-bottom: 1px solid #18181b;
        }

        .at-contact-item:last-child {
          border-bottom: none;
        }

        .at-contact-icon {
          width: 32px;
          height: 32px;
          background: #18181b;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .at-contact-icon svg {
          width: 16px;
          height: 16px;
          color: #52525b;
        }

        .at-contact-label {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.5625rem;
          color: #3f3f46;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .at-contact-value {
          font-size: 0.875rem;
          color: #e4e4e7;
          margin-top: 0.125rem;
        }

        .at-social-links {
          display: flex;
          gap: 0.5rem;
          margin-top: 1rem;
        }

        .at-social-link {
          width: 40px;
          height: 40px;
          background: #18181b;
          border: 1px solid #27272a;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #52525b;
          text-decoration: none;
          transition: all 0.2s;
          cursor: pointer;
        }

        .at-social-link:hover {
          border-color: #dc2626;
          color: #dc2626;
        }

        .at-social-link svg {
          width: 16px;
          height: 16px;
        }

        .at-edu-block {
          margin-top: 1.5rem;
        }

        .at-edu-degree {
          font-size: 0.9375rem;
          font-weight: 600;
          color: #fafafa;
        }

        .at-edu-school {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.6875rem;
          color: #52525b;
          margin-top: 0.25rem;
        }

        .at-edu-desc {
          font-size: 0.8125rem;
          line-height: 1.6;
          color: #71717a;
          margin-top: 0.5rem;
        }

        /* Footer */
        .at-footer {
          padding: 2rem;
          text-align: center;
          border-top: 1px solid #1e1e22;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.625rem;
          color: #3f3f46;
          letter-spacing: 0.05em;
        }

        /* Animations */
        .at-fade-in {
          opacity: 0;
          transform: translateY(16px);
          transition: opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1),
                      transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .at-fade-in.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .at-fade-in-delay-1 { transition-delay: 0.1s; }
        .at-fade-in-delay-2 { transition-delay: 0.2s; }
        .at-fade-in-delay-3 { transition-delay: 0.3s; }

        .at-timeline-item {
          opacity: 0;
          transform: translateX(-8px);
          transition: opacity 0.4s, transform 0.4s;
        }

        .at-timeline.visible .at-timeline-item {
          opacity: 1;
          transform: translateX(0);
        }

        .at-timeline.visible .at-timeline-item:nth-child(1) { transition-delay: 0.1s; }
        .at-timeline.visible .at-timeline-item:nth-child(2) { transition-delay: 0.2s; }

        @media (max-width: 900px) {
          .at-hero, .at-project-card, .at-exp-grid, .at-contact-grid {
            grid-template-columns: 1fr;
          }
          .at-skills-grid, .at-certs-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .at-avatar-card {
            width: 100%;
            max-width: 340px;
            margin: 0 auto;
          }
          .at-project-visual {
            min-height: 200px;
          }
          .at-nav-links { display: none; }
        }

        @media (max-width: 600px) {
          .at-skills-grid, .at-certs-grid {
            grid-template-columns: 1fr;
          }
          .at-hero-stats {
            flex-wrap: wrap;
            gap: 1.5rem;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .at-fade-in, .at-timeline-item, .at-skill-bar-fill {
            opacity: 1;
            transform: none;
            transition: none;
          }
        }
      `}</style>

      <div className="at-wrapper">
        <nav className="at-nav">
          <div className="at-nav-logo">
            <span>//</span> AUTOTECH
          </div>
          <div className="at-nav-links">
            {["hero", "skills", "projects", "experience", "contact"].map((section) => (
              <a
                key={section}
                href={`#${section}`}
                className={`at-nav-link ${activeSection === section ? "active" : ""}`}
              >
                {section === "hero" ? "About" : section}
              </a>
            ))}
          </div>
        </nav>

        {/* Hero */}
        <section id="hero" className="at-section" ref={hero.ref}>
          <div className="at-container">
            <div className="at-hero">
              <div className={`at-hero-content at-fade-in ${hero.isVisible ? "visible" : ""}`}>
                <div className="at-hero-badge">
                  AVAILABLE FOR INTERNSHIPS
                </div>
                <h1 className="at-hero-name">
                  {d.profile.name}
                  <span>{d.profile.title}</span>
                </h1>
                <div className="at-hero-rule" />
                <p className="at-hero-bio">{d.profile.bio}</p>
                <div className="at-hero-stats">
                  <div className="at-stat">
                    <div className="at-stat-value">3+</div>
                    <div className="at-stat-label">Projects Completed</div>
                  </div>
                  <div className="at-stat">
                    <div className="at-stat-value">2</div>
                    <div className="at-stat-label">Certifications</div>
                  </div>
                  <div className="at-stat">
                    <div className="at-stat-value">{d.profile.gpa}</div>
                    <div className="at-stat-label">GPA</div>
                  </div>
                </div>
                <div className="at-hero-meta">
                  <div className="at-hero-meta-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    <span>{d.profile.location}</span>
                  </div>
                  <div className="at-hero-meta-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                    <span>{d.profile.email}</span>
                  </div>
                  <div className="at-hero-meta-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                    <span>{d.profile.phone}</span>
                  </div>
                </div>
              </div>

              <div className={`at-fade-in at-fade-in-delay-2 ${hero.isVisible ? "visible" : ""}`}>
                <div className="at-avatar-card">
                  <div className="at-avatar-header">
                    <div className="at-avatar-stripe" />
                    <div className="at-avatar-pattern">
                      <svg viewBox="0 0 340 100" fill="none">
                        <circle cx="170" cy="50" r="80" stroke="#dc2626" strokeWidth="0.5" strokeDasharray="2 4"/>
                        <circle cx="170" cy="50" r="40" stroke="#3f3f46" strokeWidth="0.5"/>
                        <line x1="0" y1="50" x2="340" y2="50" stroke="#1e1e22" strokeWidth="0.5"/>
                      </svg>
                    </div>
                  </div>
                  <div className="at-avatar-initial">
                    {d.profile.name.charAt(0)}
                  </div>
                  <div className="at-avatar-body">
                    <div className="at-avatar-name">{d.profile.name}</div>
                    <div className="at-avatar-role">{d.profile.major}</div>
                    <div className="at-avatar-info">
                      <div className="at-avatar-row">
                        <span className="at-avatar-row-label">University</span>
                        <span className="at-avatar-row-value">{d.profile.university.split(" ").slice(0, 3).join(" ")}</span>
                      </div>
                      <div className="at-avatar-row">
                        <span className="at-avatar-row-label">Graduation</span>
                        <span className="at-avatar-row-value">{d.profile.graduationYear}</span>
                      </div>
                      <div className="at-avatar-row">
                        <span className="at-avatar-row-label">GPA</span>
                        <span className="at-avatar-row-value">{d.profile.gpa}</span>
                      </div>
                      <div className="at-avatar-row">
                        <span className="at-avatar-row-label">Status</span>
                        <span className="at-avatar-row-value" style={{ color: "#22c55e" }}>ACTIVE</span>
                      </div>
                    </div>
                    <div className="at-avatar-barcode">
                      {Array.from({ length: 32 }).map((_, i) => (
                        <div key={i} style={{ height: `${6 + Math.sin(i * 0.6) * 4}px` }} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="at-section" ref={skills.ref}>
          <div className="at-container">
            <div className="at-label">Technical Skills</div>
            <h2 className="at-heading">Core Competencies</h2>
            <div className="at-divider" />
            <div className="at-skills-grid">
              {d.skills.map((skill, i) => (
                <div
                  key={i}
                  className={`at-skill-card at-fade-in ${skills.isVisible ? "visible" : ""}`}
                  style={{ transitionDelay: `${i * 0.04}s` }}
                >
                  <div className="at-skill-name">{skill}</div>
                  <div className="at-skill-category">Technical</div>
                  <div className="at-skill-bar">
                    <div
                      className="at-skill-bar-fill"
                      style={{ "--level": `${70 + Math.sin(i * 1.2) * 25}%` } as React.CSSProperties}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: "2.5rem" }}>
              <div className="at-label">Certifications</div>
              <h2 className="at-heading" style={{ fontSize: "1.5rem" }}>Professional Credentials</h2>
              <div className="at-certs-grid">
                {d.certifications.map((cert, i) => (
                  <div key={i} className="at-cert-card">
                    <div className="at-cert-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="8" r="7" />
                        <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
                      </svg>
                    </div>
                    <div className="at-cert-name">{cert.name}</div>
                    <div className="at-cert-issuer">{cert.issuer}</div>
                    <div className="at-cert-date">{cert.date} — {cert.credentialId}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="at-section" ref={projects.ref}>
          <div className="at-container">
            <div className="at-label">Portfolio</div>
            <h2 className="at-heading">Featured Projects</h2>
            <div className="at-divider" />
            <div className="at-projects-grid">
              {d.projects.map((project, i) => (
                <div
                  key={i}
                  className={`at-project-card at-fade-in ${projects.isVisible ? "visible" : ""}`}
                  style={{ transitionDelay: `${i * 0.15}s` }}
                >
                  <div className="at-project-visual">
                    <div className="at-project-number">0{i + 1}</div>
                    <div className="at-project-category">{project.category}</div>
                    <TechnicalDiagram type={diagramTypes[i]} />
                  </div>
                  <div className="at-project-content">
                    <h3 className="at-project-name">{project.name}</h3>
                    <p className="at-project-desc">{project.description}</p>
                    <div className="at-project-tech">
                      {project.technologies.map((tech, j) => (
                        <span key={j}>{tech}</span>
                      ))}
                    </div>
                    <ul className="at-project-highlights">
                      {project.highlights.map((highlight, j) => (
                        <li key={j}>{highlight}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="at-section" ref={experience.ref}>
          <div className="at-container">
            <div className="at-label">Career Path</div>
            <h2 className="at-heading">Experience</h2>
            <div className="at-divider" />
            <div className="at-exp-grid">
              <div className="at-exp-sidebar">
                <div className="at-exp-count">
                  {d.experience.length}<span>+</span>
                </div>
                <div style={{ fontSize: "0.75rem", color: "#52525b", marginTop: "0.5rem" }}>
                  Years of<br/>Experience
                </div>
              </div>
              <div className={`at-exp-list at-timeline ${experience.isVisible ? "visible" : ""}`}>
                {d.experience.map((exp, i) => (
                  <div key={i} className="at-exp-item">
                    <div className="at-exp-duration">{exp.duration}</div>
                    <div>
                      <div className="at-exp-position">{exp.position}</div>
                      <div className="at-exp-company">{exp.company}</div>
                      <p className="at-exp-desc">{exp.description}</p>
                      <ul className="at-exp-achievements">
                        {exp.achievements.map((achievement, j) => (
                          <li key={j}>{achievement}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="at-section" ref={contact.ref}>
          <div className="at-container">
            <div className="at-label">Get in Touch</div>
            <h2 className="at-heading">Contact</h2>
            <div className="at-divider" />
            <div className="at-contact-grid">
              <div className={`at-contact-card at-fade-in ${contact.isVisible ? "visible" : ""}`}>
                <div className="at-contact-item">
                  <div className="at-contact-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </div>
                  <div>
                    <div className="at-contact-label">Email</div>
                    <div className="at-contact-value">{d.profile.email}</div>
                  </div>
                </div>
                <div className="at-contact-item">
                  <div className="at-contact-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </div>
                  <div>
                    <div className="at-contact-label">Phone</div>
                    <div className="at-contact-value">{d.profile.phone}</div>
                  </div>
                </div>
                <div className="at-contact-item">
                  <div className="at-contact-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div>
                    <div className="at-contact-label">Location</div>
                    <div className="at-contact-value">{d.profile.location}</div>
                  </div>
                </div>
                <div className="at-social-links">
                  {d.social.linkedin && (
                    <a href={d.social.linkedin} target="_blank" rel="noopener noreferrer" className="at-social-link">
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                      </svg>
                    </a>
                  )}
                  {d.social.github && (
                    <a href={d.social.github} target="_blank" rel="noopener noreferrer" className="at-social-link">
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                    </a>
                  )}
                  {d.social.website && (
                    <a href={d.social.website} target="_blank" rel="noopener noreferrer" className="at-social-link">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10" />
                        <line x1="2" y1="12" x2="22" y2="12" />
                        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>
              <div className={`at-contact-card at-fade-in at-fade-in-delay-2 ${contact.isVisible ? "visible" : ""}`}>
                <p className="at-text">
                  I&apos;m actively seeking internships and entry-level positions in automotive technology, 
                  EV systems, and vehicle diagnostics. Let&apos;s discuss how I can contribute to your team.
                </p>
                <div className="at-edu-block">
                  <div className="at-label">Education</div>
                  {d.education.map((edu, i) => (
                    <div key={i}>
                      <div className="at-edu-degree">{edu.degree}</div>
                      <div className="at-edu-school">{edu.school} | {edu.duration}</div>
                      <p className="at-edu-desc">{edu.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <footer className="at-footer">
          &copy; {new Date().getFullYear()} {d.profile.name}. ALL RIGHTS RESERVED.
        </footer>
      </div>
    </>
  );
}
