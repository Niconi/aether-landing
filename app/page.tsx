import Hero from "@/components/sections/Hero";
import Story from "@/components/sections/Story";
import Features from "@/components/sections/Features";
import Showcase from "@/components/sections/Showcase";
import Statistics from "@/components/sections/Statistics";
import Testimonials from "@/components/sections/Testimonials";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Hero />
      <Story />
      <Features />
      <Showcase />
      <Statistics />
      <Testimonials />
      <FinalCTA />
      <Footer />
    </main>
  );
}
