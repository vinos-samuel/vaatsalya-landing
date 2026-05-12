"use client";
import { useState } from "react";

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-[#F7F3EC]/90 backdrop-blur-sm border-b border-[#2D5240]/10">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2">
          <span className="text-[#1C3A2E] font-serif text-xl tracking-tight" style={{ fontFamily: "var(--font-playfair)" }}>
            वात्सल्य
          </span>
          <span className="text-[#1C3A2E] text-xs font-medium tracking-widest uppercase ml-1" style={{ fontFamily: "var(--font-dm-sans)" }}>
            Vaatsalya
          </span>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {["Story", "Services", "Team", "Cities"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm text-[#5C4A32] hover:text-[#1C3A2E] transition-colors"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              {item}
            </a>
          ))}
          <a
            href="#waitlist"
            className="bg-[#1C3A2E] text-[#F7F3EC] text-sm px-5 py-2.5 rounded-full hover:bg-[#2D5240] transition-colors"
            style={{ fontFamily: "var(--font-dm-sans)" }}
          >
            Join the waitlist
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden text-[#1C3A2E]"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            {menuOpen ? (
              <path d="M6 6L18 18M6 18L18 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M4 8h16M4 16h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#F7F3EC] border-t border-[#2D5240]/10 px-6 py-4 flex flex-col gap-4">
          {["Story", "Services", "Team", "Cities"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm text-[#5C4A32]"
              style={{ fontFamily: "var(--font-dm-sans)" }}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}
          <a
            href="#waitlist"
            className="bg-[#1C3A2E] text-[#F7F3EC] text-sm px-5 py-2.5 rounded-full text-center"
            style={{ fontFamily: "var(--font-dm-sans)" }}
            onClick={() => setMenuOpen(false)}
          >
            Join the waitlist
          </a>
        </div>
      )}
    </nav>
  );
}
