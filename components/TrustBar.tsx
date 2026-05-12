export default function TrustBar() {
  return (
    <div className="bg-[#2D5240] px-6 py-4">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10">
        {[
          {
            icon: (
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <circle cx="9" cy="9" r="8" stroke="#D4954A" strokeWidth="1.5" />
                <path d="M5 9l3 3 5-5" stroke="#D4954A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ),
            text: "Every report signed off by a certified Elder Care Specialist",
          },
          {
            icon: (
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <circle cx="9" cy="9" r="8" stroke="#D4954A" strokeWidth="1.5" />
                <path d="M5 9l3 3 5-5" stroke="#D4954A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ),
            text: "Audit framework validated by a trained Physiotherapist",
          },
          {
            icon: (
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <circle cx="9" cy="9" r="8" stroke="#D4954A" strokeWidth="1.5" />
                <path d="M5 9l3 3 5-5" stroke="#D4954A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ),
            text: "No report goes to a family without human review",
          },
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-2.5">
            {item.icon}
            <p className="text-xs text-[#F7F3EC]/80" style={{ fontFamily: "var(--font-dm-sans)" }}>
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
