import React, { useCallback, useEffect, useState } from 'react';
import { useParallax } from './hooks/useParallax';
import { CrtOverlay } from './components/ParallaxBackdrop';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PixelCircuitDivider, PixelSkyline } from './components/PixelArtAssets';
import {
  AboutSection,
  ExperienceSection,
  SkillsSection,
  ProjectsSection,
  CredentialsSection,
  ContactSection,
} from './components/ResumeSections';
import { CommandPalette } from './components/CommandPalette';
import { InteractiveTerminal } from './components/InteractiveTerminal';
import { AtsResumeModal } from './components/AtsResumeModal';
import { ProjectCaseStudyModal } from './components/ProjectCaseStudyModal';
import { resumeData } from './data/resumeData';

const SECTION_IDS = ['top', 'about', 'experience', 'skills', 'projects', 'credentials', 'contact'];

export default function App() {
  const { scrollY, scrollProgress, mouseX, mouseY } = useParallax();

  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('hari-portfolio-theme') || 'dark';
    } catch {
      return 'dark';
    }
  });
  const [crtEnabled, setCrtEnabled] = useState(false);
  const [activeSection, setActiveSection] = useState('top');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [atsOpen, setAtsOpen] = useState(false);
  const [activeProjectModal, setActiveProjectModal] = useState(null);
  const [toast, setToast] = useState(null);

  // Sync theme to <html data-theme="...">
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('hari-portfolio-theme', theme);
    } catch {
      // ignore storage restrictions
    }
  }, [theme]);

  const notify = useCallback((message) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      notify(next === 'light' ? 'Switched to White Mode' : 'Switched to Dark Mode');
      return next;
    });
  }, [notify]);

  // Global keyboard shortcuts (Ctrl+K / Cmd+K for Command Palette)
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Scroll-spy for active section highlighting
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const openProject = useCallback((project, tab = 'overview') => {
    setActiveProjectModal({ project, tab });
  }, []);

  return (
    <div className="relative min-h-screen" style={{ backgroundColor: 'var(--bg-page)' }}>
      {/* Optional CRT Scanlines Overlay */}
      <CrtOverlay enabled={crtEnabled} theme={theme} />

      {/* Sticky Pro HUD Navigation */}
      <Navbar
        scrollProgress={scrollProgress}
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
        crtEnabled={crtEnabled}
        onToggleCrt={() => setCrtEnabled((v) => !v)}
        onOpenPalette={() => setPaletteOpen(true)}
        onOpenTerminal={() => setTerminalOpen(true)}
        onOpenAtsModal={() => setAtsOpen(true)}
      />

      {/* Floating Right-Side Pixel Depth Mini-Map */}
      <aside
        className="fixed top-1/2 right-4 z-30 hidden -translate-y-1/2 flex-col gap-2.5 xl:flex no-print"
        aria-label="Section depth indicator"
      >
        {SECTION_IDS.map((id) => {
          const active = activeSection === id;
          return (
            <a
              key={id}
              href={`#${id}`}
              title={id.toUpperCase()}
              className="group flex items-center justify-end gap-2"
            >
              <span
                className={`font-mono-code text-[9px] uppercase transition-opacity ${
                  active ? 'opacity-100' : 'opacity-0 group-hover:opacity-80'
                }`}
                style={{ color: 'var(--accent-primary)' }}
              >
                {id}
              </span>
              <span
                className="block h-2.5 w-2.5 border transition-transform"
                style={{
                  borderColor: active ? 'var(--accent-primary)' : 'var(--border-main)',
                  backgroundColor: active ? 'var(--accent-primary)' : 'var(--bg-surface)',
                  transform: active ? 'scale(1.25)' : 'scale(1)',
                }}
              />
            </a>
          );
        })}
      </aside>

      {/* Main Content */}
      <main>
        {/* 1. Dedicated Parallax Pixel Skyline Hero Stage */}
        <HeroSection
          scrollY={scrollY}
          mouseX={mouseX}
          mouseY={mouseY}
          theme={theme}
          onOpenTerminal={() => setTerminalOpen(true)}
          onOpenAtsModal={() => setAtsOpen(true)}
          onOpenMusoDemo={() => openProject(resumeData.projects[0], 'demo')}
        />

        {/* 2. Solid, Ultra-Clean Resume Content Canvas (glides smoothly over Hero skyline, zero background clutter) */}
        <div
          className="relative z-10 pt-10"
          style={{
            backgroundColor: 'var(--bg-page)',
            backgroundImage:
              'linear-gradient(to right, var(--grid-line) 1px, transparent 1px), linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        >
          <AboutSection />

          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <PixelCircuitDivider />
          </div>
          <ExperienceSection scrollY={scrollY} />

          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <PixelCircuitDivider />
          </div>
          <SkillsSection />

          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <PixelCircuitDivider />
          </div>
          <ProjectsSection onOpenProject={openProject} />

          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <PixelCircuitDivider />
          </div>
          <CredentialsSection />

          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <PixelCircuitDivider />
          </div>
          <ContactSection onNotify={notify} />

          {/* 3. Clean Unobstructed Parallax Pixel Skyline Horizon Strip directly above Footer */}
          <div className="relative h-32 w-full overflow-hidden sm:h-44 no-print" aria-hidden="true">
            <div
              className="absolute -inset-x-12 bottom-0 h-32 opacity-85 sm:h-44"
              style={{
                transform: `translate3d(${mouseX * -10}px, 0, 0)`,
              }}
            >
              <PixelSkyline variant="far" theme={theme} />
            </div>
            <div
              className="absolute -inset-x-16 bottom-0 h-24 opacity-100 sm:h-32"
              style={{
                transform: `translate3d(${mouseX * -20}px, 0, 0)`,
              }}
            >
              <PixelSkyline variant="near" theme={theme} />
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer
        className="border-t-2 py-6 font-mono-code text-xs no-print"
        style={{
          backgroundColor: 'var(--bg-nav)',
          borderColor: 'var(--border-subtle)',
          color: 'var(--text-muted)',
        }}
      >
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 sm:flex-row sm:px-6">
          <span>
            © {new Date().getFullYear()} {resumeData.personal.name} •{' '}
            {resumeData.personal.role} @ {resumeData.personal.companyShort}
          </span>
          <span style={{ color: 'var(--accent-primary)' }}>
            CTRL+K COMMAND PALETTE • DARK &amp; WHITE MODE • PIXEL PARALLAX
          </span>
        </div>
      </footer>

      {/* Interactive Modals */}
      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
        crtEnabled={crtEnabled}
        onToggleCrt={() => setCrtEnabled((v) => !v)}
        onOpenTerminal={() => setTerminalOpen(true)}
        onOpenAtsModal={() => setAtsOpen(true)}
        onOpenProject={openProject}
        onNotify={notify}
      />

      <InteractiveTerminal
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onSetTheme={(t) => {
          setTheme(t);
          notify(t === 'light' ? 'Switched to White Mode' : 'Switched to Dark Mode');
        }}
        onOpenProject={openProject}
        onOpenAtsModal={() => setAtsOpen(true)}
      />

      <AtsResumeModal isOpen={atsOpen} onClose={() => setAtsOpen(false)} />

      {activeProjectModal && (
        <ProjectCaseStudyModal
          key={`${activeProjectModal.project.id}-${activeProjectModal.tab}`}
          project={activeProjectModal.project}
          initialTab={activeProjectModal.tab}
          onClose={() => setActiveProjectModal(null)}
        />
      )}

      {/* Toast Notification */}
      {toast && (
        <div
          className="fixed right-5 bottom-5 z-50 border-2 px-4 py-2.5 font-mono-code text-xs font-semibold shadow-xl no-print"
          style={{
            backgroundColor: 'var(--bg-surface-solid)',
            borderColor: 'var(--accent-primary)',
            color: 'var(--text-primary)',
          }}
        >
          ✓ {toast}
        </div>
      )}
    </div>
  );
}
