import { useCallback, useEffect, useRef, useState } from 'react';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { TechStackSection } from './components/TechStackSection';
import { ContactFooter } from './components/ContactFooter';
import { BackToTop } from './components/BackToTop';
import { ProjectDrawer } from './components/ProjectDrawer';
import { PROJECTS, type ProjectItem } from './data/portfolio';
import { useScrollReveal } from './hooks/useScrollReveal';
import type { PreviewOrigin } from './hooks/useSharedPreview';

function PortfolioShell() {
  useScrollReveal();
  const { locale } = useLanguage();
  const previewOriginRef = useRef<PreviewOrigin | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(() => {
    const id = new URLSearchParams(window.location.search).get('project');
    return PROJECTS.find((project) => project.id === id) ?? null;
  });
  const selectProject = useCallback((project: ProjectItem, preview?: HTMLElement | null) => {
    previewOriginRef.current = preview ? { element: preview, rect: preview.getBoundingClientRect() } : null;
    const url = new URL(window.location.href);
    url.searchParams.set('project', project.id);
    window.history.pushState({ portfolioProject: true }, '', url);
    setSelectedProject(project);
  }, []);
  const closeProject = useCallback(() => {
    if (window.history.state?.portfolioProject) window.history.back();
    else {
      const url = new URL(window.location.href);
      url.searchParams.delete('project');
      window.history.replaceState(null, '', url);
      setSelectedProject(null);
    }
  }, []);
  useEffect(() => {
    const sync = () => {
      previewOriginRef.current = null;
      const id = new URLSearchParams(window.location.search).get('project');
      setSelectedProject(PROJECTS.find((project) => project.id === id) ?? null);
    };
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, []);
  return <>
    <a className="skip-link" href="#main-content">{locale === 'vi' ? 'Chuyển tới nội dung chính' : 'Skip to main content'}</a>
    <Navbar />
    <main id="main-content" tabIndex={-1}>
      <HeroSection />
      <ProjectsSection onSelectProject={selectProject} />
      <TechStackSection />
    </main>
    <ContactFooter />
    <BackToTop />
    <ProjectDrawer project={selectedProject} onClose={closeProject} previewOrigin={previewOriginRef.current} />
  </>;
}
export function App() { return <LanguageProvider><PortfolioShell /></LanguageProvider>; }
export default App;
