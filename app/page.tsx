import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import HowItWorks from "@/components/HowItWorks";
import TwoWays from "@/components/TwoWays";
import TrustBar from "@/components/TrustBar";
import TheReport from "@/components/TheReport";
import WhyWeBuilt from "@/components/WhyWeBuilt";
import Team from "@/components/Team";
import Cities from "@/components/Cities";
import WaitlistCTA from "@/components/WaitlistCTA";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Problem />
        <HowItWorks />
        <TrustBar />
        <TwoWays />
        <TheReport />
        <WhyWeBuilt />
        <Team />
        <Cities />
        <WaitlistCTA />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
