import dynamic from "next/dynamic";
import Navigation from "@/components/Navigation";
import Hero from "@/components/sections/Hero";
import BackgroundElements from "@/components/ui/BackgroundElements";

const About = dynamic(() => import("@/components/sections/About"), { ssr: true });
const Amenities = dynamic(() => import("@/components/sections/Amenities"), { ssr: true });
const Pricing = dynamic(() => import("@/components/sections/Pricing"), { ssr: true });
const Contact = dynamic(() => import("@/components/sections/Contact"), { ssr: true });
const Footer = dynamic(() => import("@/components/sections/Footer"), { ssr: true });

export default function Home() {
  return (
    <main className="bg-black min-h-screen relative">
      <BackgroundElements />
      <Navigation />
      <Hero />
      <About />
      <Amenities />
      <Pricing />
      <Contact />
      <Footer />
    </main>
  );
}
