'use client';

import React, { useEffect, useRef, useState } from 'react';
import { GithubIcon } from '@/components/icons/BrandIcons';
import { ContactBentoSection } from '@/components/portfolio/ContactBentoSection';
import { HeroBentoGrid } from '@/components/portfolio/HeroBentoGrid';
import { PrecisionHeader } from '@/components/portfolio/PrecisionHeader';
import { ProjectBentoSection } from '@/components/portfolio/ProjectBentoSection';
import { ProjectInspectorSheet } from '@/components/portfolio/ProjectInspectorSheet';
import { SkillsMatrix } from '@/components/portfolio/SkillsMatrix';
import { LanguageProvider, useLanguage } from '@/core/i18n/LanguageContext';
import { ThemeProvider, useTheme } from '@/core/theme/ThemeContext';
import { PROJECTS, type ProjectItem } from '@/data/projects';

const CONTACT_EMAIL = 'nguyenkhang1642@gmail.com';
const COPYRIGHT_YEAR = 2026;

function PortfolioAppContent() {
  const { theme, toggleTheme } = useTheme();
  const { language, toggleLanguage, t } = useLanguage();

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
    } catch {
      const tempInput = document.createElement('input');
      tempInput.value = CONTACT_EMAIL;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand('copy');
      document.body.removeChild(tempInput);
    }

    setCopiedEmail(true);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedEmail(false);
    }, 2000);
  };

  const realWorldProjects = PROJECTS.filter((project) => project.group === 'real-world');
  const courseworkProjects = PROJECTS.filter((project) => project.group === 'coursework');

  return (
    <div
      className="min-h-[100dvh] flex flex-col font-sans"
      style={{ backgroundColor: 'var(--background)', color: 'var(--foreground)' }}
    >
      <PrecisionHeader
        t={t}
        language={language}
        theme={theme}
        onToggleLanguage={toggleLanguage}
        onToggleTheme={toggleTheme}
      />

      <main
        id="main-content"
        className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-16 sm:space-y-20"
      >
        <HeroBentoGrid
          t={t}
          language={language}
          realWorldProjects={realWorldProjects}
          courseworkProjects={courseworkProjects}
          copiedEmail={copiedEmail}
          onCopyEmail={handleCopyEmail}
          onSelectProject={setSelectedProject}
        />

        <ProjectBentoSection
          id="projects"
          title={t.projects.realWorldTitle}
          subtitle={t.projects.realWorldSubtitle}
          countLabel={t.projects.realWorldCount}
          projects={realWorldProjects}
          language={language}
          t={t}
          onSelectProject={setSelectedProject}
        />

        <ProjectBentoSection
          id="coursework"
          title={t.projects.courseworkTitle}
          subtitle={t.projects.courseworkSubtitle}
          countLabel={t.projects.courseworkCount}
          projects={courseworkProjects}
          language={language}
          t={t}
          onSelectProject={setSelectedProject}
        />

        <SkillsMatrix t={t} />

        <ContactBentoSection
          t={t}
          copiedEmail={copiedEmail}
          onCopyEmail={handleCopyEmail}
        />
      </main>

      <footer
        className="border-t py-6 mt-12"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-recessed)' }}
      >
        <div
          className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono-tech"
          style={{ color: 'var(--muted)' }}
        >
          <p>
            &copy; {COPYRIGHT_YEAR} {t.footer.rights}
          </p>
          <div className="flex items-center gap-5">
            <a
              href="#top"
              className="hover:underline underline-offset-4 transition-colors"
              style={{ color: 'var(--foreground)' }}
            >
              {t.footer.backToTop}
            </a>
            <a
              href="https://github.com/khang1604"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:underline underline-offset-4 transition-colors"
              style={{ color: 'var(--foreground)' }}
            >
              <GithubIcon className="w-3.5 h-3.5" aria-hidden="true" />
              <span translate="no">GitHub</span>
            </a>
          </div>
        </div>
      </footer>

      <ProjectInspectorSheet
        project={selectedProject}
        language={language}
        t={t}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

export default function HomePage() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <PortfolioAppContent />
      </LanguageProvider>
    </ThemeProvider>
  );
}
