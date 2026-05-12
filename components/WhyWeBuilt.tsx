export default function WhyWeBuilt() {
  return (
    <section id="story" className="bg-[#EDE8DF] px-6 py-20 md:py-28">
      <div className="max-w-6xl mx-auto">
        <p
          className="text-xs tracking-widest uppercase text-[#8C7A62] mb-10"
          style={{ fontFamily: "var(--font-dm-sans)" }}
        >
          04. Why we are
        </p>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left — copy */}
          <div>
            <h2
              className="text-3xl md:text-4xl text-[#1C3A2E] mb-6"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              We built this{" "}
              <span className="italic">because we needed it.</span>
            </h2>
            <p
              className="text-[#5C4A32] leading-relaxed mb-5"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              We built Vaatsalya because we needed it. Friends with parents in Mumbai
              and Pune. Living in different cities and countries. We searched for a
              trusted service that would simply make our parents&apos; homes safer
              and found nothing that worked.
            </p>
            <p
              className="text-[#5C4A32] leading-relaxed mb-5"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              So we built it. With a clinical advisor, a vetted contractor network,
              and the patience this work deserves.
            </p>
            <p
              className="text-[#5C4A32] leading-relaxed"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              Vaatsalya is a Sanskrit word that usually means the love a parent has
              for their child. We&apos;ve inverted it. This is what the child gives back.
            </p>
          </div>

          {/* Right — meaning block */}
          <div className="flex flex-col gap-5">
            {/* Name etymology */}
            <div className="bg-[#1C3A2E] rounded-2xl p-8">
              <p
                className="text-[#F7F3EC]/50 text-xs tracking-widest uppercase mb-3"
                style={{ fontFamily: "var(--font-dm-sans)" }}
              >
                The name
              </p>
              <p
                className="text-[#F7F3EC] text-4xl mb-2"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                वात्सल्य
              </p>
              <p
                className="text-[#F7F3EC]/70 text-sm leading-relaxed"
                style={{ fontFamily: "var(--font-dm-sans)" }}
              >
                Sanskrit. The love a parent carries for their child.
                Here, inverted. The love a child returns.
              </p>
            </div>

            {/* Cities bridge */}
            <div className="bg-[#F7F3EC] rounded-2xl p-6 flex items-center justify-between">
              <div className="text-center">
                <p className="text-[#C4733A] text-xs mb-1" style={{ fontFamily: "var(--font-dm-sans)" }}>Parents</p>
                <p className="text-[#1C3A2E] font-medium" style={{ fontFamily: "var(--font-playfair)" }}>Mumbai</p>
                <p className="text-[#1C3A2E] font-medium" style={{ fontFamily: "var(--font-playfair)" }}>Pune</p>
              </div>
              <div className="flex-1 flex items-center justify-center px-4">
                <div className="w-full border-t-2 border-dashed border-[#4A7C59]/40 relative">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#EDE8DF] px-2">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M10 3v14M3 10l7 7 7-7" stroke="#4A7C59" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="text-center">
                <p className="text-[#2D5240] text-xs mb-1" style={{ fontFamily: "var(--font-dm-sans)" }}>Families</p>
                <p className="text-[#1C3A2E] font-medium" style={{ fontFamily: "var(--font-playfair)" }}>Anywhere</p>
                <p className="text-[#8C7A62] text-xs mt-0.5" style={{ fontFamily: "var(--font-dm-sans)" }}>in India or abroad</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
