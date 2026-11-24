import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ExperienceSection } from './components/ExperienceSection';
import { FeaturedCaseStudy } from './components/FeaturedCaseStudy';
import { ProjectsSection } from './components/ProjectsSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ContactFooter } from './components/ContactFooter';
import { ProjectDialog } from './components/ProjectDialog';
import { useTheme } from './hooks/useMotion';
import type { ProjectItem } from './data/projects';

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [theme, toggleTheme] = useTheme();

  return (
    <div className="min-h-dvh flex flex-col bg-[var(--bg-page)] text-[var(--text-main)]">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main id="main-content" className="flex-1">
        <HeroSection onInspectProject={setSelectedProject} />
        <ExperienceSection />
        <FeaturedCaseStudy onInspectProject={setSelectedProject} />
        <ProjectsSection onInspectProject={setSelectedProject} />
        <CapabilitiesSection />
      </main>
      <ContactFooter />
      <ProjectDialog
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

export default App;
