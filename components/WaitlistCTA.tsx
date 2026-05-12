"use client";
import { useState } from "react";

export default function WaitlistCTA() {
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, city }),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("success");
      setEmail("");
      setCity("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="waitlist" className="bg-[#1C3A2E] px-6 py-20 md:py-28">
      <div className="max-w-xl mx-auto text-center">
        {/* Devanagari wordmark */}
        <p
          className="text-[#F7F3EC]/40 text-3xl mb-6 tracking-widest"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          वात्सल्य
        </p>

        <h2
          className="text-3xl md:text-4xl text-[#F7F3EC] mb-4"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          The love a parent gave you,
          <br />
          <span className="italic">returned as a safer home.</span>
        </h2>

        <p
          className="text-[#F7F3EC]/60 mb-10"
          style={{ fontFamily: "var(--font-dm-sans)" }}
        >
          Leave your email. We&apos;ll reach out personally to understand your parents&apos; home. No algorithm. No funnel.
        </p>

        {status === "success" ? (
          <div className="bg-[#2D5240] rounded-2xl px-8 py-8 text-center">
            <div className="w-12 h-12 rounded-full bg-[#4A7C59]/30 flex items-center justify-center mx-auto mb-4">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M5 12l5 5L20 7" stroke="#4A7C59" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <p className="text-[#F7F3EC] text-lg mb-2" style={{ fontFamily: "var(--font-playfair)" }}>
              You&apos;re on the list.
            </p>
            <p className="text-[#F7F3EC]/60 text-sm" style={{ fontFamily: "var(--font-dm-sans)" }}>
              We&apos;ll be in touch personally. Not a newsletter. A real conversation.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <input
              type="email"
              required
              placeholder="Your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#2D5240] text-[#F7F3EC] placeholder-[#F7F3EC]/40 rounded-full px-6 py-4 text-sm outline-none focus:ring-2 focus:ring-[#C4733A]/50 border border-[#4A7C59]/30"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            />
            <input
              type="text"
              placeholder="Your parents' city (e.g. Mumbai)"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full bg-[#2D5240] text-[#F7F3EC] placeholder-[#F7F3EC]/40 rounded-full px-6 py-4 text-sm outline-none focus:ring-2 focus:ring-[#C4733A]/50 border border-[#4A7C59]/30"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="bg-[#C4733A] text-[#F7F3EC] rounded-full px-6 py-4 text-sm font-medium hover:bg-[#D4843A] transition-colors disabled:opacity-60"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              {status === "loading" ? "Sending…" : "Join the waitlist →"}
            </button>
            {status === "error" && (
              <p className="text-[#C4733A] text-xs text-center" style={{ fontFamily: "var(--font-dm-sans)" }}>
                Something went wrong. Please try again or WhatsApp us directly.
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}
