/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { CursorRing } from './components/CursorRing';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ResumeModal } from './components/ResumeModal';
import type { PageRoute, ProjectCategory } from './data/portfolio';
import { ContactPage } from './pages/ContactPage';
import { EducationPage } from './pages/EducationPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';

const PAGE_TITLES: Record<PageRoute, string> = {
  home: 'Huzaifa Safdar — AI/ML Engineer & Full-Stack Developer',
  projects: 'Huzaifa Safdar — Projects',
  experience: 'Huzaifa Safdar — Work Experience Timeline',
  education: 'Huzaifa Safdar — Education & Certifications',
  contact: 'Huzaifa Safdar — Contact & Hire Me',
};

const VALID_CATEGORIES = new Set<ProjectCategory>(['all', 'ai-ml', 'full-stack', 'pipelines']);

function parseHash(): { route: PageRoute; category: ProjectCategory } {
  const raw = window.location.hash.replace(/^#\/?/, '');
  const [pathPart, queryPart] = raw.split('?');
  const normalized = (pathPart || '').trim().toLowerCase();

  let route: PageRoute = 'home';
  if (normalized === 'projects') route = 'projects';
  else if (normalized === 'experience') route = 'experience';
  else if (normalized === 'education') route = 'education';
  else if (normalized === 'contact') route = 'contact';

  let category: ProjectCategory = 'all';
  if (queryPart) {
    const params = new URLSearchParams(queryPart);
    const paramCat = params.get('category') as ProjectCategory | null;
    if (paramCat && VALID_CATEGORIES.has(paramCat)) {
      category = paramCat;
    }
  }

  return { route, category };
}

function buildHash(route: PageRoute, category?: ProjectCategory): string {
  if (route === 'home') return '#/';
  if (route === 'projects' && category && category !== 'all') {
    return `#/projects?category=${category}`;
  }
  return `#/${route}`;
}

export default function App() {
  const initial = parseHash();
  const [route, setRoute] = useState<PageRoute>(initial.route);
  const [projectCategory, setProjectCategory] = useState<ProjectCategory>(initial.category);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      const next = parseHash();
      setRoute(next.route);
      setProjectCategory(next.category);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[route];
  }, [route]);

  const navigate = useCallback((nextRoute: PageRoute, category?: ProjectCategory) => {
    const nextCategory =
      nextRoute === 'projects' ? (category ?? 'all') : 'all';
    const nextHash = buildHash(nextRoute, nextCategory);

    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }

    setRoute(nextRoute);
    if (nextRoute === 'projects') {
      setProjectCategory(nextCategory);
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleProjectCategoryChange = useCallback((category: ProjectCategory) => {
    setProjectCategory(category);
    const nextHash = buildHash('projects', category);
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash);
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-warm-sand text-deep-brown font-body antialiased selection:bg-clay selection:text-near-white">
      <CursorRing />
      <Header currentRoute={route} onNavigate={(next) => navigate(next)} />

      <main className="flex-1">
        {route === 'home' && (
          <HomePage
            onNavigate={navigate}
            onOpenResume={() => setIsResumeOpen(true)}
          />
        )}
        {route === 'projects' && (
          <ProjectsPage
            activeCategory={projectCategory}
            onCategoryChange={handleProjectCategoryChange}
            onNavigate={(next) => navigate(next)}
          />
        )}
        {route === 'experience' && (
          <ExperiencePage onNavigate={(next) => navigate(next)} />
        )}
        {route === 'education' && (
          <EducationPage onNavigate={(next) => navigate(next)} />
        )}
        {route === 'contact' && <ContactPage />}
      </main>

      <Footer />

      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </div>
  );
}
