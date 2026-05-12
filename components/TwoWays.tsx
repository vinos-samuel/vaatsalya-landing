export default function TwoWays() {
  return (
    <section id="services" className="bg-[#1C3A2E] px-6 py-20 md:py-28">
      <div className="max-w-6xl mx-auto">
        <h2
          className="text-3xl md:text-4xl text-[#F7F3EC] mb-4 text-center"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Two ways in. One safer home.
        </h2>
        <p
          className="text-[#F7F3EC]/60 text-center mb-16 max-w-lg mx-auto"
          style={{ fontFamily: "var(--font-dm-sans)" }}
        >
          Whether you want us to handle everything or just need a starting point. We&apos;ve built for both.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Managed Service */}
          <div className="bg-[#F7F3EC] rounded-3xl p-8">
            <p
              className="text-xs tracking-widest uppercase text-[#8C7A62] mb-2"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              The Trust Engine
            </p>
            <h3
              className="text-2xl text-[#1C3A2E] mb-1"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Managed Service
            </h3>
            <p
              className="text-[#C4733A] text-sm mb-6"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              Mumbai &amp; Pune
            </p>

            <ul className="space-y-3 mb-8">
              {[
                "Professional 90-min on-site home audit",
                "AI-powered safety report within 24 hours",
                "Three-tier action plan with cost estimates",
                "We coordinate vetted contractors",
                "Before &amp; after photo documentation",
                "Top-up from anywhere in the world",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="mt-0.5 shrink-0">
                    <circle cx="8" cy="8" r="7.5" stroke="#4A7C59" strokeWidth="1" />
                    <path d="M5 8l2 2 4-4" stroke="#4A7C59" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span
                    className="text-sm text-[#5C4A32] leading-snug"
                    style={{ fontFamily: "var(--font-dm-sans)" }}
                    dangerouslySetInnerHTML={{ __html: item }}
                  />
                </li>
              ))}
            </ul>

            <a
              href="#waitlist"
              className="block w-full text-center bg-[#1C3A2E] text-[#F7F3EC] px-6 py-3 rounded-full text-sm hover:bg-[#2D5240] transition-colors"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              Book a managed audit
            </a>
          </div>

          {/* Self-Serve App */}
          <div className="bg-[#2D5240] rounded-3xl p-8 border border-[#4A7C59]/30">
            <p
              className="text-xs tracking-widest uppercase text-[#F7F3EC]/50 mb-2"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              The Scale Engine
            </p>
            <h3
              className="text-2xl text-[#F7F3EC] mb-1"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Self-Serve App
            </h3>
            <p
              className="text-[#D4954A] text-sm mb-6"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              Coming soon
            </p>

            <ul className="space-y-3 mb-8">
              {[
                "Walk the home room by room with your phone",
                "Guided photo capture with AI prompts",
                "Hazard identification in each room",
                "Automated safety report, plain language",
                "Curated product recommendations",
                "Connect to vetted local suppliers",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="mt-0.5 shrink-0">
                    <circle cx="8" cy="8" r="7.5" stroke="#D4954A" strokeWidth="1" />
                    <path d="M5 8l2 2 4-4" stroke="#D4954A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span
                    className="text-sm text-[#F7F3EC]/80 leading-snug"
                    style={{ fontFamily: "var(--font-dm-sans)" }}
                  >
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <a
              href="#waitlist"
              className="block w-full text-center border border-[#D4954A] text-[#D4954A] px-6 py-3 rounded-full text-sm hover:bg-[#D4954A]/10 transition-colors"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              Join the waitlist for early access
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
