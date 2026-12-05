import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { StarryNightCanvas } from './components/StarryNightCanvas';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { AboutSection } from './components/AboutSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ToolkitSection } from './components/ToolkitSection';
import { ContactFooter } from './components/ContactFooter';
import { ProjectDialog } from './components/ProjectDialog';
import {
  INITIAL_CERTIFICATIONS,
  INITIAL_EXPERIENCES,
  INITIAL_PROFILE,
  INITIAL_PROJECTS,
  INITIAL_TOOLKIT,
  type ProjectItem,
} from './data/projects';

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-dvh flex flex-col bg-[#050a18] text-[#f8fafc]">
        <StarryNightCanvas />
        <div className="relative z-10 flex min-h-dvh flex-col">
          <Navbar profile={INITIAL_PROFILE} />
          <main id="main-content" className="flex-1">
            <HeroSection profile={INITIAL_PROFILE} />
            <ProjectsSection
              projects={INITIAL_PROJECTS}
              onInspectProject={setSelectedProject}
            />
            <AboutSection profile={INITIAL_PROFILE} />
            <ExperienceSection
              experiences={INITIAL_EXPERIENCES}
              profile={INITIAL_PROFILE}
            />
            <ToolkitSection
              profile={INITIAL_PROFILE}
              toolkit={INITIAL_TOOLKIT}
              certifications={INITIAL_CERTIFICATIONS}
            />
          </main>
          <ContactFooter profile={INITIAL_PROFILE} />
        </div>
        <ProjectDialog
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
