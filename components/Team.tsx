const team = [
  {
    role: "Clinical Advisor",
    name: "Elder Care Specialist",
    desc: "Validates every room-by-room risk framework against clinical standards. Reviews product and modification recommendations for accuracy.",
    tag: "Physiotherapy · Elder Care",
  },
  {
    role: "Operations Partner",
    name: "Niraj Poojari",
    desc: "Leads every home audit in Mumbai and Pune. Owns our contractor network and ensures every job is completed to the standard we promise.",
    tag: "Mumbai · Pune Operations",
  },
  {
    role: "Family Partner",
    name: "Vinos Samuel",
    desc: "Strategy, brand, and NRI community access. Based in Singapore. Building Vaatsalya for the families he knows, starting with his own.",
    tag: "Strategy · Brand · Singapore",
  },
  {
    role: "Product & AI",
    name: "Dheeraj",
    desc: "Architect of the AI audit engine. Building the platform from audit tool to self-serve app to B2B infrastructure.",
    tag: "Technology · AI · Melbourne",
  },
];

export default function Team() {
  return (
    <section id="team" className="bg-[#F7F3EC] px-6 py-20 md:py-28">
      <div className="max-w-6xl mx-auto">
        <p
          className="text-xs tracking-widest uppercase text-[#8C7A62] mb-4"
          style={{ fontFamily: "var(--font-dm-sans)" }}
        >
          05. The people
        </p>
        <h2
          className="text-3xl md:text-4xl text-[#1C3A2E] mb-4"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Built by people with parents in India.
        </h2>
        <p
          className="text-[#8C7A62] mb-16 max-w-lg"
          style={{ fontFamily: "var(--font-dm-sans)" }}
        >
          Not a corporate wellness company. Not a home improvement service. A small team that felt the gap and decided to close it.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member) => (
            <div
              key={member.role}
              className="bg-[#EDE8DF] rounded-2xl p-6 flex flex-col gap-4"
            >
              {/* Avatar placeholder */}
              <div className="w-14 h-14 rounded-full bg-[#2D5240]/15 flex items-center justify-center">
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                  <circle cx="14" cy="10" r="5" stroke="#2D5240" strokeWidth="1.5" />
                  <path d="M4 24c0-5.523 4.477-10 10-10s10 4.477 10 10" stroke="#2D5240" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>
              <div>
                <p
                  className="text-xs text-[#C4733A] tracking-wide mb-1"
                  style={{ fontFamily: "var(--font-dm-sans)" }}
                >
                  {member.role}
                </p>
                <p
                  className="text-[#1C3A2E] font-medium mb-2"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {member.name}
                </p>
                <p
                  className="text-xs text-[#5C4A32] leading-relaxed mb-3"
                  style={{ fontFamily: "var(--font-dm-sans)" }}
                >
                  {member.desc}
                </p>
                <span
                  className="text-xs text-[#8C7A62] border border-[#2D5240]/20 px-2 py-1 rounded-full"
                  style={{ fontFamily: "var(--font-dm-sans)" }}
                >
                  {member.tag}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
