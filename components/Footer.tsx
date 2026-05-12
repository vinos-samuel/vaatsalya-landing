export default function Footer() {
  return (
    <footer className="bg-[#1C3A2E] px-6 py-12 border-t border-[#2D5240]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        {/* Logo */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[#F7F3EC] font-serif text-lg" style={{ fontFamily: "var(--font-playfair)" }}>
              वात्सल्य
            </span>
            <span className="text-[#F7F3EC]/70 text-xs tracking-widest uppercase" style={{ fontFamily: "var(--font-dm-sans)" }}>
              Vaatsalya
            </span>
          </div>
          <p className="text-[#F7F3EC]/40 text-xs" style={{ fontFamily: "var(--font-dm-sans)" }}>
            Mumbai · Pune · vaatsalya.care
          </p>
        </div>

        {/* Links */}
        <div className="flex items-center gap-6">
          {["Story", "Services", "Team", "Cities"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-xs text-[#F7F3EC]/50 hover:text-[#F7F3EC] transition-colors"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              {item}
            </a>
          ))}
        </div>

        {/* Contact */}
        <div className="text-right">
          <p className="text-xs text-[#F7F3EC]/40 mb-1" style={{ fontFamily: "var(--font-dm-sans)" }}>
            hello@vaatsalya.care
          </p>
          <p className="text-xs text-[#F7F3EC]/25" style={{ fontFamily: "var(--font-dm-sans)" }}>
            © 2026 Vaatsalya. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
