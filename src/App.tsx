import { useState } from 'react';
import { SmoothScrollProvider } from './context/SmoothScrollContext';
import { FilmGrain } from './components/FilmGrain';
import { OpticalCursor } from './components/OpticalCursor';
import { ViewfinderHUD } from './components/ViewfinderHUD';
import { IndexOverlay } from './components/IndexOverlay';
import { Act0Intro } from './sections/Act0Intro';
import { Act1Hero } from './sections/Act1Hero';
import { Act2Story } from './sections/Act2Story';
import { Act3Capabilities } from './sections/Act3Capabilities';
import { Act4Projects, type SelectedProjectPayload } from './sections/Act4Projects';
import { CaseStudyPortal } from './sections/CaseStudyPortal';
import { Act5Approach } from './sections/Act5Approach';
import { Act6Exploration } from './sections/Act6Exploration';
import { Act7Contact } from './sections/Act7Contact';

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [heroRevealStarted, setHeroRevealStarted] = useState(false);
  const [isIndexOpen, setIsIndexOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<SelectedProjectPayload | null>(null);

  const isOverlayActive = !introDone || isIndexOpen || selectedProject !== null;

  return (
    <SmoothScrollProvider>
      <a href="#portfolio-main" className="skip-link">
        Skip to main content
      </a>
      <FilmGrain />
      <OpticalCursor />

      {!introDone && (
        <Act0Intro
          onRevealStart={() => setHeroRevealStarted(true)}
          onComplete={() => setIntroDone(true)}
        />
      )}

      <ViewfinderHUD
        isIndexOpen={isIndexOpen}
        onOpenIndex={() => setIsIndexOpen(true)}
        isOverlayActive={isOverlayActive}
      />

      <main id="portfolio-main" style={{ position: 'relative' }}>
        {/* Foreground Exhibition Stage (Acts 01–06) */}
        <div
          style={{
            position: 'relative',
            zIndex: 'var(--z-curtain-cover)' as unknown as number,
            backgroundColor: 'var(--bg-void)',
          }}
        >
          <Act1Hero isReady={heroRevealStarted} />
          <Act2Story />
          <Act3Capabilities />
          <Act4Projects onSelectProject={(payload) => setSelectedProject(payload)} />
          <Act5Approach />
          <Act6Exploration />
        </div>

        {/* Dedicated Contact Experience & Editorial Footer (Act 07) */}
        <Act7Contact />
      </main>

      <IndexOverlay
        isOpen={isIndexOpen}
        onClose={() => setIsIndexOpen(false)}
        onSelectProject={(project) =>
          setSelectedProject({
            project,
            rect: new DOMRect(0, window.innerHeight, window.innerWidth, 0),
            borderRadius: '0px',
          })
        }
      />

      {selectedProject && (
        <CaseStudyPortal
          project={selectedProject.project}
          originRect={selectedProject.rect}
          originRadius={selectedProject.borderRadius}
          onClose={() => setSelectedProject(null)}
          onSwitchProject={(nextProject) =>
            setSelectedProject({
              project: nextProject,
              rect: new DOMRect(0, window.innerHeight, window.innerWidth, 0),
              borderRadius: '0px',
            })
          }
        />
      )}
    </SmoothScrollProvider>
  );
}
