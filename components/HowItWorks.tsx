const steps = [
  {
    num: "01",
    title: "A conversation",
    body: "It starts with a short call with you, not your parent. We understand the home, the parent, the concerns. No forms. No jargon.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="15" stroke="#4A7C59" strokeWidth="1.5" />
        <path d="M10 12h12M10 16h8M10 20h10" stroke="#4A7C59" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "The audit at home",
    body: "Our trained advisor visits the home in Mumbai or Pune. 90 minutes. Every room. Every hazard photographed, scored, and documented.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="15" stroke="#4A7C59" strokeWidth="1.5" />
        <path d="M10 22L10 14L16 9L22 14V22H18V18H14V22H10Z" stroke="#4A7C59" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Your plan, by email",
    body: "Within 24 hours you receive a clear report: findings, risk scores, three tiers of action. You choose what to do. We tell you exactly what it costs.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="15" stroke="#4A7C59" strokeWidth="1.5" />
        <rect x="8" y="10" width="16" height="12" rx="2" stroke="#4A7C59" strokeWidth="1.5" />
        <path d="M8 13l8 5 8-5" stroke="#4A7C59" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "We handle the rest",
    body: "You approve, we execute. Our vetted contractor network installs everything. Before and after photos at every step. You stay informed from wherever you are.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="15" stroke="#4A7C59" strokeWidth="1.5" />
        <path d="M10 16l4 4 8-8" stroke="#4A7C59" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-[#F7F3EC] px-6 py-20 md:py-28">
      <div className="max-w-6xl mx-auto">
        <p
          className="text-xs tracking-widest uppercase text-[#8C7A62] mb-4"
          style={{ fontFamily: "var(--font-dm-sans)" }}
        >
          02. How it works
        </p>
        <h2
          className="text-3xl md:text-4xl text-[#1C3A2E] mb-4"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Four moves.{" "}
          <span className="italic">Most of them from your sofa.</span>
        </h2>
        <p
          className="text-[#8C7A62] mb-16 max-w-lg"
          style={{ fontFamily: "var(--font-dm-sans)" }}
        >
          You don&apos;t need to be in India. You just need to make one call.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <div key={step.num} className="relative">
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-4 left-[calc(100%_-_8px)] w-full h-px border-t border-dashed border-[#2D5240]/25 z-0" />
              )}
              <div className="relative z-10">
                <div className="mb-4">{step.icon}</div>
                <p
                  className="text-xs text-[#C4733A] tracking-widest mb-2"
                  style={{ fontFamily: "var(--font-dm-sans)" }}
                >
                  {step.num}
                </p>
                <h3
                  className="text-lg text-[#1C3A2E] mb-3"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {step.title}
                </h3>
                <p
                  className="text-sm text-[#5C4A32] leading-relaxed"
                  style={{ fontFamily: "var(--font-dm-sans)" }}
                >
                  {step.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
