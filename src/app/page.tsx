import { Navigation } from "@/components/Navigation";
import { ScrollEnergyLine } from "@/components/ScrollEnergyLine";
import { Hero } from "@/components/hero/Hero";
import { ServiceRows } from "@/components/services/ServiceRows";
import { InteractiveHouse } from "@/components/house/InteractiveHouse";
import { ProjectFinder } from "@/components/project-finder/ProjectFinder";
import { ProcessReveal } from "@/components/process/ProcessReveal";
import { ProjectsGrid } from "@/components/projects/ProjectsGrid";
import { PowerOnSection } from "@/components/PowerOnSection";
import { About } from "@/components/about/About";
import { CTASection } from "@/components/cta/CTASection";
import { Contact } from "@/components/contact/Contact";
import { Footer } from "@/components/Footer";
import { MobileQuickContact } from "@/components/MobileQuickContact";

export default function Home() {
  return (
    <>
      <ScrollEnergyLine />
      <Navigation />
      <main>
        <Hero />
        <ServiceRows />
        <InteractiveHouse />
        <ProcessReveal />
        <ProjectFinder />
        <ProjectsGrid />
        <PowerOnSection />
        <About />
        <CTASection />
        <Contact />
      </main>
      <Footer />
      <MobileQuickContact />
    </>
  );
}
