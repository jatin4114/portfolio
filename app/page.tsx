import { AboutSection } from "@/components/sections/about";
import { ContactSection } from "@/components/sections/contact";
import { CredentialsSection } from "@/components/sections/credentials";
import { EducationSection } from "@/components/sections/education";
import { ExperienceSection } from "@/components/sections/experience";
import { FaqSection } from "@/components/sections/faq";
import { GitHubSection } from "@/components/sections/github";
import { HeroSection } from "@/components/sections/hero";
import { NowSection } from "@/components/sections/now";
import { ProjectsSection } from "@/components/sections/projects";
import { ResumeSection } from "@/components/sections/resume";
import { SkillsSection } from "@/components/sections/skills";
import { WritingSection } from "@/components/sections/writing";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { IntroOverlay } from "@/components/intro-overlay";
import { ScrollProgress } from "@/components/scroll-progress";
import { VelocityMarquee } from "@/components/velocity-marquee";
import { PondRipple, SunsetPond } from "@/components/effects/sunset-pond";

// GitHub stats are fetched at build time (static export), so they refresh on each deploy.

export default function Home() {
  return (
    <>
      <IntroOverlay />
      <ScrollProgress />
      <Navbar />
      <main>
        <HeroSection />
        <VelocityMarquee />
        <AboutSection />
        <NowSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <CredentialsSection />
        <WritingSection />
        <SunsetPond>
          <GitHubSection />
          <FaqSection />
          <ResumeSection />
          <PondRipple>
            <ContactSection />
          </PondRipple>
        </SunsetPond>
        <EducationSection />
      </main>
      <div className="dark bg-[#04040c] text-foreground">
        <Footer />
      </div>
    </>
  );
}
