const live = ["Mumbai", "Pune"];
const soon = ["Bengaluru", "Delhi NCR", "Hyderabad", "Chennai", "Ahmedabad"];

export default function Cities() {
  return (
    <section id="cities" className="bg-[#EDE8DF] px-6 py-20 md:py-28">
      <div className="max-w-6xl mx-auto">
        <p
          className="text-xs tracking-widest uppercase text-[#8C7A62] mb-4"
          style={{ fontFamily: "var(--font-dm-sans)" }}
        >
          06. Where we are
        </p>
        <h2
          className="text-3xl md:text-4xl text-[#1C3A2E] mb-16"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Two cities today.{" "}
          <span className="italic">For families in seventeen, soon.</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Live */}
          <div>
            <p
              className="text-sm text-[#4A7C59] font-medium mb-6"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              Live now
            </p>
            <div className="space-y-4">
              {live.map((city) => (
                <div key={city} className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#4A7C59]" />
                  <span
                    className="text-xl text-[#1C3A2E]"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    {city}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Coming soon */}
          <div>
            <p
              className="text-sm text-[#8C7A62] font-medium mb-6"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              Your city next — join the waitlist
            </p>
            <div className="space-y-4">
              {soon.map((city) => (
                <div key={city} className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full border border-[#8C7A62]" />
                  <span
                    className="text-xl text-[#8C7A62]"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    {city}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
