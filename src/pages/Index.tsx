import { Reveal } from '@/components/Reveal';

import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ExperienceSection from '@/components/ExperienceSection';
import SkillsSection from '@/components/SkillsSection';
import ProjectsSection from '@/components/ProjectsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative">
      <div className="grain" />
      <div className="ambient-wash" />

      <Header />

      <main className="relative z-10">
        <HeroSection />

        <Reveal width="100%">
          <AboutSection />
        </Reveal>
        <Reveal width="100%">
          <ExperienceSection />
        </Reveal>
        <Reveal width="100%">
          <SkillsSection />
        </Reveal>
        <Reveal width="100%">
          <ProjectsSection />
        </Reveal>
        <Reveal width="100%">
          <ContactSection />
        </Reveal>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
