import Navbar from "@/components/Navbar";
import ProfileCard from "@/components/ProfileCard";
import AboutSection from "@/components/AboutSection";
import ExperienceSection from "@/components/ExperienceSection";
import MetricsSection from "@/components/MetricsSection";
import SkillSection from "@/components/SkillSection";
import ProjectsSection from "@/components/ProjectsSection";
import EducationSection from "@/components/EducationSection";
import AvailabilitySection from "@/components/AvailabilitySection";
import AlliancesSection from "@/components/AlliancesSection";
import ServicesWidget from "@/components/ServicesWidget";

export default function Home() {
  return (
    <div id="inicio" className="min-h-screen bg-[var(--background)] bg-grid-pattern" suppressHydrationWarning>
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-6" suppressHydrationWarning>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12" suppressHydrationWarning>
          {/* Columna izquierda: perfil */}
          <aside className="lg:col-span-4 xl:col-span-3" suppressHydrationWarning>
            <div className="lg:sticky lg:top-20" suppressHydrationWarning>
              <ProfileCard />
            </div>
          </aside>

          {/* Columna centro: feed */}
          <div className="space-y-6 lg:col-span-5 xl:col-span-6" suppressHydrationWarning>
            <AboutSection />
            <ExperienceSection />
            <MetricsSection />
            <SkillSection />
            <ProjectsSection />
            <EducationSection />
            <AlliancesSection />
            <AvailabilitySection />
          </div>

          {/* Columna derecha: servicios (Flip Cards) */}
          <aside className="lg:col-span-3 xl:col-span-3" suppressHydrationWarning>
            <div className="lg:sticky lg:top-20" suppressHydrationWarning>
              <ServicesWidget />
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
