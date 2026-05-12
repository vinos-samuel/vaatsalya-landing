export default function Problem() {
  return (
    <section id="story" className="bg-[#EDE8DF] px-6 py-20 md:py-28">
      <div className="max-w-6xl mx-auto">
        <p
          className="text-xs tracking-widest uppercase text-[#8C7A62] mb-10"
          style={{ fontFamily: "var(--font-dm-sans)" }}
        >
          01. The problem
        </p>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left — headline + copy */}
          <div>
            <h2
              className="text-3xl md:text-4xl lg:text-[2.6rem] leading-[1.2] text-[#1C3A2E] mb-6"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Most falls don&apos;t happen on a wet street.{" "}
              <span className="italic text-[#C4733A]">They happen on a familiar floor.</span>
            </h2>

            <p
              className="text-[#5C4A32] leading-relaxed mb-6"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              Tiled floors, sharp edges, step thresholds, dim corridors, nothing to hold
              on to. The home doesn&apos;t look dangerous until it is. We find the parts
              that matter, before they matter.
            </p>

            <p
              className="text-[#5C4A32] leading-relaxed"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              We do it for the child who can&apos;t be there. The one watching from
              Singapore, from London, from Toronto. Who needs to know, not just hope,
              that their parent is safe.
            </p>
          </div>

          {/* Right — stats grid */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { num: "1 in 3", label: "adults over 60 fall every year in India", highlight: false },
              { num: "80%", label: "of those falls happen at home, not outside", highlight: true },
              { num: "6 sec", label: "is all it takes. Recovery takes months.", highlight: false },
              { num: "5", label: "recurring hazards found in nearly every home we audit", highlight: false },
            ].map((stat) => (
              <div
                key={stat.num}
                className={`rounded-2xl p-6 ${stat.highlight ? "bg-[#C4733A] text-[#F7F3EC]" : "bg-[#F7F3EC] text-[#1C3A2E]"}`}
              >
                <p
                  className="text-3xl font-normal mb-2"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {stat.num}
                </p>
                <p
                  className={`text-xs leading-snug ${stat.highlight ? "text-[#F7F3EC]/80" : "text-[#8C7A62]"}`}
                  style={{ fontFamily: "var(--font-dm-sans)" }}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
