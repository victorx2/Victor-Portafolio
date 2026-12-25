import SiteHeader from "@/components/landing/SiteHeader";
import Hero from "@/components/landing/Hero";
import MetricsRail from "@/components/landing/MetricsRail";
import ServicesBlock from "@/components/landing/ServicesBlock";
import ProjectsBento from "@/components/landing/ProjectsBento";
import ExperienceRail from "@/components/landing/ExperienceRail";
import SkillsMatrix from "@/components/landing/SkillsMatrix";
import ContactBlock from "@/components/landing/ContactBlock";
import SiteFooter from "@/components/landing/SiteFooter";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 bg-grid-pattern opacity-40"
      />
      <div className="relative z-10">
        <SiteHeader />
        <main>
          <Hero />
          <MetricsRail />
          <ServicesBlock />
          <ProjectsBento />
          <ExperienceRail />
          <SkillsMatrix />
          <ContactBlock />
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}
