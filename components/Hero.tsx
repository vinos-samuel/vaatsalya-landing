import HeroIllustration from "./svgs/HeroIllustration";

export default function Hero() {
  return (
    <section className="bg-[#F7F3EC] px-6 pt-16 pb-20 md:pt-24 md:pb-28">
      <div className="max-w-6xl mx-auto">
        {/* Eyebrow */}
        <p
          className="text-xs tracking-widest uppercase text-[#8C7A62] mb-8"
          style={{ fontFamily: "var(--font-dm-sans)" }}
        >
          For aging parents. And the children far from home.
        </p>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left — copy */}
          <div>
            <h1
              className="text-4xl md:text-5xl lg:text-[3.4rem] leading-[1.15] text-[#1C3A2E] font-normal mb-6"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              The home they raised you in shouldn&apos;t be the thing that hurts them.
            </h1>
            <p
              className="text-[#5C4A32] text-lg leading-relaxed mb-10 max-w-lg"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              Vaatsalya is a professional home safety service for aging parents in India.
              We audit every room, plan every change, and manage the work. So the place
              they call home stays the place that keeps them safe.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#waitlist"
                className="inline-flex items-center justify-center gap-2 bg-[#1C3A2E] text-[#F7F3EC] px-7 py-3.5 rounded-full text-sm font-medium hover:bg-[#2D5240] transition-colors"
                style={{ fontFamily: "var(--font-dm-sans)" }}
              >
                Join the waitlist
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 border border-[#2D5240]/30 text-[#2D5240] px-7 py-3.5 rounded-full text-sm font-medium hover:border-[#2D5240] transition-colors"
                style={{ fontFamily: "var(--font-dm-sans)" }}
              >
                See how it works
              </a>
            </div>

            {/* Testimonial */}
            <div className="mt-12 pt-8 border-t border-[#2D5240]/15">
              <p
                className="text-[#5C4A32] text-sm italic leading-relaxed mb-3"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                &ldquo;We fixed what mattered. Nothing felt intrusive. It still looks like
                their home. It just doesn&apos;t feel dangerous anymore.&rdquo;
              </p>
              <p
                className="text-xs text-[#8C7A62] tracking-wide"
                style={{ fontFamily: "var(--font-dm-sans)" }}
              >
                Priya C., Singapore. Parents in Pune.
              </p>
            </div>
          </div>

          {/* Right — illustration */}
          <div className="flex items-center justify-center">
            <div className="w-full max-w-md">
              <HeroIllustration />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
