import CinematicAtmosphere from "@/components/CinematicAtmosphere";
import Hero from "@/components/Hero";
import PainPoints from "@/components/PainPoints";
import Story from "@/components/Story";
import Mechanism from "@/components/Mechanism";
import Services from "@/components/Services";
import WhatYouGet from "@/components/WhatYouGet";
import Transformation from "@/components/Transformation";
import Testimonials from "@/components/Testimonials";
import Objections from "@/components/Objections";
import Guarantee from "@/components/Guarantee";
import Features from "@/components/Features";
import Presence from "@/components/Presence";
import Stats from "@/components/Stats";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import BottomNav from "@/components/BottomNav";
import LanguageSwitcher from "@/components/LanguageSwitcher";

const Index = () => {
  return (
    <main className="min-h-screen bg-background pb-16">
      <CinematicAtmosphere />
      <LanguageSwitcher />
      <Hero />
      <PainPoints />
      <Story />
      <Mechanism />
      <Services />
      <WhatYouGet />
      <Transformation />
      <Testimonials />
      <Objections />
      <Guarantee />
      <Features />
      <Presence />
      <Stats />
      <FAQ />
      <FinalCTA />
      <Footer />
      <WhatsAppButton />
      <BottomNav />
    </main>
  );
};

export default Index;
