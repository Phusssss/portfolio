"use client";

import { PaperCollageData } from "../types";
import { SocialIcon, MediaIcon, SocialKey, MediaKey } from "./Shared";

interface ContactSectionProps {
  data: PaperCollageData;
  label: string;
  title: string;
  description: string;
}

export function ContactSection({ data, label, title, description }: ContactSectionProps) {
  const d = data;
  const socialEntries = (["instagram", "tiktok", "youtube", "linkedin", "twitter"] as SocialKey[])
    .filter((key) => Boolean(d.social[key]))
    .map((key) => ({ key, href: d.social[key] }));
  const mediaIcons: MediaKey[] = ["camera", "video", "mic", "megaphone", "broadcast", "calendar"];

  return (
    <section id="contact" className="pc-card-section">
      <div className="pc-section-label">{label}</div>
      <h2 className="pc-section-title">{title}</h2>
      <div className="pc-section-rule" />
      <div className="pc-contact-grid">
        <div>
          <p className="pc-text">{description}</p>
          <div className="pc-chip-grid" style={{ marginBottom: "1rem" }}>
            {mediaIcons.map((icon) => (
              <span key={icon} className="pc-chip" style={{ display: "inline-flex", alignItems: "center", gap: ".45rem" }}>
                <MediaIcon type={icon} />
                {icon}
              </span>
            ))}
          </div>
          <div className="pc-social">
            {socialEntries.map(({ key, href }) => (
              <a key={key} href={href} target="_blank" rel="noreferrer">
                <SocialIcon type={key} />
                <span>{key}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="pc-contact-list">
          {d.profile.email && (
            <div className="pc-contact-row">
              <div className="pc-contact-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="M22 4l-10 8L2 4" />
                </svg>
              </div>
              <div>
                <div className="pc-contact-label">Email</div>
                <div className="pc-contact-value">{d.profile.email}</div>
              </div>
            </div>
          )}
          {d.profile.phone && (
            <div className="pc-contact-row">
              <div className="pc-contact-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <div>
                <div className="pc-contact-label">Phone</div>
                <div className="pc-contact-value">{d.profile.phone}</div>
              </div>
            </div>
          )}
          {d.profile.location && (
            <div className="pc-contact-row">
              <div className="pc-contact-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <div>
                <div className="pc-contact-label">Location</div>
                <div className="pc-contact-value">{d.profile.location}</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
