export default function TheReport() {
  return (
    <section className="bg-[#F7F3EC] px-6 py-20 md:py-28">
      <div className="max-w-6xl mx-auto">
        <p
          className="text-xs tracking-widest uppercase text-[#8C7A62] mb-10"
          style={{ fontFamily: "var(--font-dm-sans)" }}
        >
          03. The report
        </p>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left — copy */}
          <div>
            <h2
              className="text-3xl md:text-4xl text-[#1C3A2E] mb-6"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              A document you can act on.
            </h2>
            <p
              className="text-[#5C4A32] leading-relaxed mb-8"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              Not a vague checklist. Not an overwhelming survey. A clear, room-by-room
              breakdown of what we found, what it means, and what to do about it first.
            </p>

            <div className="space-y-4 mb-8">
              {[
                { label: "Hazards", desc: "Every risk in every room, photographed and scored Low, Medium, or High" },
                { label: "Priority order", desc: "Three clearly costed action tiers: quick wins to full modifications" },
                { label: "Products", desc: "Specific items recommended, not generic advice" },
                { label: "Execution", desc: "Approve online. We coordinate everything from there." },
              ].map((item) => (
                <div key={item.label} className="flex gap-4 items-start">
                  <div className="w-2 h-2 rounded-full bg-[#C4733A] mt-2 shrink-0" />
                  <div>
                    <p className="text-[#1C3A2E] text-sm font-medium mb-0.5" style={{ fontFamily: "var(--font-dm-sans)" }}>
                      {item.label}
                    </p>
                    <p className="text-[#8C7A62] text-sm" style={{ fontFamily: "var(--font-dm-sans)" }}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Clinical sign-off badge */}
            <div className="bg-[#EDE8DF] rounded-2xl px-5 py-4 flex items-start gap-3">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="shrink-0 mt-0.5">
                <circle cx="10" cy="10" r="9" stroke="#4A7C59" strokeWidth="1.5" />
                <path d="M6 10l3 3 5-5" stroke="#4A7C59" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <p className="text-xs text-[#5C4A32] leading-relaxed" style={{ fontFamily: "var(--font-dm-sans)" }}>
                Every audit and report is reviewed and signed off by our{" "}
                <span className="font-medium text-[#1C3A2E]">Elder Care Specialist</span> and{" "}
                <span className="font-medium text-[#1C3A2E]">trained Physiotherapist</span> before it reaches you.
              </p>
            </div>
          </div>

          {/* Right — report mockup matching design */}
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-lg border border-[#EDE8DF] overflow-hidden">

              {/* Report top bar */}
              <div className="bg-[#1C3A2E] px-6 py-4 flex items-center justify-between">
                <div>
                  <p className="text-[#F7F3EC]/60 text-xs mb-0.5" style={{ fontFamily: "var(--font-dm-sans)" }}>
                    Vaatsalya Home Safety Audit
                  </p>
                  <p className="text-[#F7F3EC] text-sm font-medium" style={{ fontFamily: "var(--font-playfair)" }}>
                    Sharma Residence, Bandra West
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[#F7F3EC]/50 text-xs" style={{ fontFamily: "var(--font-dm-sans)" }}>Mumbai</p>
                  <p className="text-[#F7F3EC]/50 text-xs" style={{ fontFamily: "var(--font-dm-sans)" }}>April 2026</p>
                </div>
              </div>

              {/* Risk summary bar */}
              <div className="px-6 py-3 bg-[#F7F3EC] border-b border-[#EDE8DF] flex items-center gap-4">
                <span className="text-xs font-medium" style={{ fontFamily: "var(--font-dm-sans)", color: "#C4733A" }}>
                  2 High priority
                </span>
                <span className="text-[#EDE8DF]">|</span>
                <span className="text-xs font-medium" style={{ fontFamily: "var(--font-dm-sans)", color: "#D4954A" }}>
                  2 Medium
                </span>
                <span className="text-[#EDE8DF]">|</span>
                <span className="text-xs font-medium" style={{ fontFamily: "var(--font-dm-sans)", color: "#4A7C59" }}>
                  1 Low
                </span>
              </div>

              {/* Room rows */}
              <div className="divide-y divide-[#F7F3EC]">
                {[
                  {
                    room: "Bathroom",
                    risk: "High",
                    findings: ["No grab bars", "Wet tile floor", "No non-slip mat"],
                    action: "Install grab bar + non-slip mat",
                    riskColor: "#C4733A",
                  },
                  {
                    room: "Entrance",
                    risk: "High",
                    findings: ["Unsecured doormat", "Unlit step", "No handrail"],
                    action: "Secure mat, add motion light + rail",
                    riskColor: "#C4733A",
                  },
                  {
                    room: "Bedroom",
                    risk: "Medium",
                    findings: ["Bed too high", "No nightlight path"],
                    action: "Bed risers + plug-in night lights",
                    riskColor: "#D4954A",
                  },
                  {
                    room: "Living Room",
                    risk: "Medium",
                    findings: ["Loose rug", "Cord across walkway"],
                    action: "Rug tape + cable management",
                    riskColor: "#D4954A",
                  },
                  {
                    room: "Kitchen",
                    risk: "Low",
                    findings: ["Heavy items stored high"],
                    action: "Reorganise storage layout",
                    riskColor: "#4A7C59",
                  },
                ].map((row) => (
                  <div key={row.room} className="px-6 py-3.5 flex items-start gap-4">
                    <div
                      className="text-xs font-medium px-2 py-0.5 rounded mt-0.5 shrink-0 w-14 text-center"
                      style={{ backgroundColor: `${row.riskColor}18`, color: row.riskColor, fontFamily: "var(--font-dm-sans)" }}
                    >
                      {row.risk}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-[#1C3A2E] mb-0.5" style={{ fontFamily: "var(--font-dm-sans)" }}>
                        {row.room}
                      </p>
                      <p className="text-xs text-[#8C7A62]" style={{ fontFamily: "var(--font-dm-sans)" }}>
                        {row.findings.join(" · ")}
                      </p>
                    </div>
                    <div className="text-xs text-[#4A7C59] text-right max-w-[110px] leading-snug shrink-0 hidden sm:block" style={{ fontFamily: "var(--font-dm-sans)" }}>
                      {row.action}
                    </div>
                  </div>
                ))}
              </div>

              {/* Sign-off footer */}
              <div className="px-6 py-3 bg-[#F7F3EC] border-t border-[#EDE8DF] flex items-center gap-2">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <circle cx="7" cy="7" r="6" stroke="#4A7C59" strokeWidth="1.2" />
                  <path d="M4 7l2 2 4-4" stroke="#4A7C59" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <p className="text-xs text-[#8C7A62]" style={{ fontFamily: "var(--font-dm-sans)" }}>
                  Reviewed and signed off by Elder Care Specialist + Physiotherapist
                </p>
              </div>
            </div>

            {/* Subtle shadow layer */}
            <div className="absolute -bottom-2 -right-2 w-full h-full bg-[#EDE8DF] rounded-2xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}
