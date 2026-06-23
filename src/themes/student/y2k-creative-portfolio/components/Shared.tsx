"use client";

export function Nav({ name }: { name: string }) {
  return (
    <>
      <nav className="y2k-nav">
        <div className="y2k-nav-brand">{name}</div>
        <div className="y2k-nav-links">
          <a href="#hero">Home</a>
          <a href="#about-me">About</a>
          <a href="#work-experience">Work</a>
        </div>
      </nav>
      <div className="y2k-orange-pill" />
      <div className="y2k-orange-circle" />
    </>
  );
}

export function Footer({ name }: { name: string }) {
  return (
    <footer className="y2k-footer">
      <div className="y2k-footer-text">
        © 2024 {name}. All rights reserved.
      </div>
      <div className="y2k-footer-links">
        <a href="#">Privacy</a>
        <a href="#">Terms</a>
        <a href="#">Contact</a>
      </div>
    </footer>
  );
}

export function SearchPlayIcons() {
  return (
    <div className="y2k-hero-bottom y2k-fade-in">
      <div className="y2k-hero-bottom-icons">
        <button className="y2k-icon-btn" aria-label="Search">
          <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
        </button>
        <button className="y2k-icon-btn" aria-label="Play">
          <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
        </button>
      </div>
    </div>
  );
}
