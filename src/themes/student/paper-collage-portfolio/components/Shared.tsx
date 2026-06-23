"use client";

import type { CSSProperties } from "react";
import type { PaperCollageData } from "../types";

export type SocialKey = keyof PaperCollageData["social"];
export type MediaKey = "camera" | "video" | "mic" | "megaphone" | "broadcast" | "calendar";

export function SocialIcon({ type }: { type: SocialKey }) {
  switch (type) {
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "tiktok":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M14 3v10.2a4.2 4.2 0 1 1-3-4.02" />
          <path d="M14 3c.9 2.3 2.7 4.1 5 4.7" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="6" width="18" height="12" rx="4" />
          <path d="M10 9l5 3-5 3V9z" fill="currentColor" stroke="none" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M8 10v6" />
          <path d="M8 7.5v.2" />
          <path d="M12 16v-3.2c0-1.2.7-2.1 1.9-2.1 1 0 1.6.7 1.6 2.1V16" />
        </svg>
      );
    case "twitter":
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M20 7.5c-.6.3-1.3.5-2 .6a3.2 3.2 0 0 0-5.6 2.2v1a9 9 0 0 1-6.5-3.3s-3.5 7 4.5 10a10 10 0 0 1-6 1.5c8 4.4 17.5-1.6 17.5-10v-.5c.7-.5 1.3-1.2 1.7-2z" />
        </svg>
      );
  }
}

export function MediaIcon({ type }: { type: MediaKey }) {
  switch (type) {
    case "camera":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
          <circle cx="12" cy="13" r="4" />
        </svg>
      );
    case "video":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polygon points="23 7 16 12 23 17 23 7" />
          <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
        </svg>
      );
    case "mic":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
          <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
          <line x1="12" y1="19" x2="12" y2="23" />
          <line x1="8" y1="23" x2="16" y2="23" />
        </svg>
      );
    case "megaphone":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 11l18-5v12L3 13v-2z" />
          <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
        </svg>
      );
    case "broadcast":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="2" />
          <path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49m11.31-2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14" />
        </svg>
      );
    case "calendar":
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M8 3v4M16 3v4M3 9h18" />
        </svg>
      );
  }
}

function Tape({ className = "" }: { className?: string }) {
  return <div className={`pc-tape ${className}`} aria-hidden="true" />;
}

export function Polaroid({
  src,
  title,
  subtitle,
  rotate,
  align = "center",
  className = "",
}: {
  src: string;
  title: string;
  subtitle: string;
  rotate: number;
  align?: "left" | "center" | "right";
  className?: string;
}) {
  return (
    <div className={`pc-polaroid ${className}`.trim()} style={{ "--pc-rotate": `${rotate}deg` } as CSSProperties}>
      <Tape className="pc-polaroid-tape-top" />
      <Tape className="pc-polaroid-tape-bottom" />
      <div className="pc-polaroid-frame">
        <img
          src={src}
          alt={title}
          className="pc-polaroid-image"
          style={{ objectPosition: align === "left" ? "22% center" : align === "right" ? "78% center" : "center center" }}
        />
      </div>
      <div className="pc-polaroid-caption">
        <div className="pc-polaroid-title">{title}</div>
        <div className="pc-polaroid-subtitle">{subtitle}</div>
      </div>
    </div>
  );
}
