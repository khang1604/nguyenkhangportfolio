'use client';

import React from 'react';
import { ArrowUpRight, Check, Copy, Mail, MapPin } from 'lucide-react';
import { GithubIcon } from '@/components/icons/BrandIcons';
import type { Language, TranslationDictionary } from '@/core/i18n/translations';
import type { ProjectItem } from '@/data/projects';

interface HeroBentoGridProps {
  t: TranslationDictionary;
  language: Language;
  realWorldProjects: ProjectItem[];
  courseworkProjects: ProjectItem[];
  copiedEmail: boolean;
  onCopyEmail: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export const HeroBentoGrid: React.FC<HeroBentoGridProps> = ({
  t,
  language,
  realWorldProjects,
  courseworkProjects,
  copiedEmail,
  onCopyEmail,
  onSelectProject,
}) => {
  return (
    <section id="top" aria-labelledby="hero-heading" className="scroll-mt-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-4">
        <div
          className="bento-enter bento-enter-1 lg:col-span-8 rounded-[14px] border p-6 sm:p-8 flex flex-col justify-between gap-6"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--border)',
          }}
        >
          <div>
            <h1
              id="hero-heading"
              className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight"
              style={{ color: 'var(--foreground)' }}
            >
              {t.hero.name}
            </h1>
            <p
              className="font-mono-tech text-xs sm:text-sm font-semibold uppercase tracking-wider mt-2.5"
              style={{ color: 'var(--accent-ink)' }}
            >
              {t.hero.role}
            </p>
            <p
              className="mt-4 text-sm sm:text-base leading-relaxed max-w-[56ch]"
              style={{ color: 'var(--body)' }}
            >
              {t.hero.bio}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="mailto:nguyenkhang1642@gmail.com"
              className="precision-press min-h-[44px] px-5 py-2.5 rounded-[8px] text-sm font-semibold inline-flex items-center gap-2 hover:opacity-95"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-fg)',
              }}
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>{t.hero.emailBtn}</span>
            </a>

            <a
              href="https://github.com/khang1604"
              target="_blank"
              rel="noopener noreferrer"
              className="precision-press min-h-[44px] px-4 py-2.5 rounded-[8px] border text-sm font-semibold inline-flex items-center gap-2"
              style={{
                backgroundColor: 'var(--surface-elevated)',
                borderColor: 'var(--border-strong)',
                color: 'var(--foreground)',
              }}
            >
              <GithubIcon className="w-4 h-4" aria-hidden="true" />
              <span translate="no">{t.hero.githubBtn} / khang1604</span>
            </a>
          </div>
        </div>

        <aside
          className="bento-enter bento-enter-2 lg:col-span-4 rounded-[14px] border p-6 flex flex-col justify-between gap-5"
          style={{
            backgroundColor: 'var(--surface-recessed)',
            borderColor: 'var(--border)',
          }}
        >
          <div>
            <h2
              className="font-mono-tech text-xs font-semibold uppercase tracking-wider"
              style={{ color: 'var(--accent-ink)' }}
            >
              {t.hero.overviewTitle}
            </h2>

            <div
              className="grid grid-cols-2 gap-4 mt-4 py-3.5 border-y"
              style={{ borderColor: 'var(--border)' }}
            >
              <div>
                <span
                  className="block font-display font-mono-tech text-3xl font-extrabold"
                  style={{ color: 'var(--accent-ink)' }}
                >
                  0{realWorldProjects.length}
                </span>
                <span
                  className="block font-mono-tech text-xs mt-1"
                  style={{ color: 'var(--muted)' }}
                >
                  {t.hero.realWorldStat}
                </span>
              </div>

              <div className="border-l pl-4" style={{ borderColor: 'var(--border)' }}>
                <span
                  className="block font-display font-mono-tech text-3xl font-extrabold"
                  style={{ color: 'var(--foreground)' }}
                >
                  0{courseworkProjects.length}
                </span>
                <span
                  className="block font-mono-tech text-xs mt-1"
                  style={{ color: 'var(--muted)' }}
                >
                  {t.hero.courseworkStat}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            <p
              translate="no"
              className="font-mono-tech text-xs sm:text-sm font-semibold break-all"
              style={{ color: 'var(--foreground)' }}
            >
              nguyenkhang1642@gmail.com
            </p>

            <button
              type="button"
              onClick={onCopyEmail}
              className="precision-press min-h-[44px] w-full px-3.5 py-2 rounded-[8px] border text-xs sm:text-sm font-semibold flex items-center justify-between gap-2"
              style={{
                backgroundColor: 'var(--surface-elevated)',
                borderColor: 'var(--border-strong)',
                color: 'var(--foreground)',
              }}
            >
              <span aria-live="polite">
                {copiedEmail ? t.contact.copiedEmail : t.contact.copyEmail}
              </span>
              <span className="copy-icon-stack" aria-hidden="true">
                <span className="copy-icon-layer" data-visible={copiedEmail ? 'false' : 'true'}>
                  <Copy className="w-4 h-4" />
                </span>
                <span className="copy-icon-layer" data-visible={copiedEmail ? 'true' : 'false'}>
                  <Check className="w-4 h-4" style={{ color: 'var(--accent-ink)' }} />
                </span>
              </span>
            </button>

            <div
              className="flex items-center gap-2 pt-1 font-mono-tech text-xs"
              style={{ color: 'var(--muted)' }}
            >
              <MapPin className="w-3.5 h-3.5 flex-shrink-0" style={{ color: 'var(--accent-ink)' }} aria-hidden="true" />
              <span>{t.hero.locationValue}</span>
            </div>
          </div>
        </aside>

        <div
          className="bento-enter bento-enter-3 lg:col-span-7 rounded-[14px] border p-5 sm:p-6 flex flex-col justify-between"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--border)',
          }}
        >
          <div>
            <div
              className="flex items-baseline justify-between gap-4 pb-3 border-b"
              style={{ borderColor: 'var(--border)' }}
            >
              <h2
                className="font-display text-base sm:text-lg font-bold"
                style={{ color: 'var(--foreground)' }}
              >
                {t.projects.realWorldTitle}
              </h2>
              <span
                className="font-mono-tech text-xs font-semibold flex-shrink-0"
                style={{ color: 'var(--accent-ink)' }}
              >
                {t.projects.realWorldCount}
              </span>
            </div>

            <div className="divide-y" style={{ borderColor: 'var(--border)' }}>
              {realWorldProjects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="precision-trigger precision-row precision-press w-full text-left px-2.5 py-3 rounded-[8px] grid grid-cols-[1fr_auto] sm:grid-cols-[52px_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 transition-colors"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <span
                    className="col-start-1 row-start-1 font-mono-tech text-xs font-semibold"
                    style={{ color: 'var(--muted)' }}
                  >
                    {project.code}
                  </span>

                  <div className="col-span-2 row-start-2 sm:col-span-1 sm:col-start-2 sm:row-start-1 min-w-0">
                    <span
                      className="block font-display font-semibold text-sm sm:text-[15px] sm:truncate"
                      style={{ color: 'var(--foreground)' }}
                    >
                      {project.title}
                    </span>
                    <span
                      className="block text-xs truncate mt-0.5"
                      style={{ color: 'var(--muted)' }}
                    >
                      {project.subtitle[language]}
                    </span>
                  </div>

                  <span
                    className="col-start-2 row-start-1 sm:col-start-3 sm:row-start-1 justify-self-end font-mono-tech text-xs font-semibold px-2.5 py-1 rounded-[6px] inline-flex items-center gap-1"
                    style={
                      project.demoUrl
                        ? {
                            backgroundColor: 'var(--accent-tint)',
                            color: 'var(--accent-ink)',
                          }
                        : {
                            backgroundColor: 'var(--surface-elevated)',
                            color: 'var(--muted)',
                          }
                    }
                  >
                    <span>{project.statusStamp[language]}</span>
                    <ArrowUpRight className="precision-arrow-diag w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div
          className="bento-enter bento-enter-4 lg:col-span-5 rounded-[14px] border p-5 sm:p-6 flex flex-col justify-between"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--border)',
          }}
        >
          <div>
            <div
              className="flex items-baseline justify-between gap-4 pb-3 border-b"
              style={{ borderColor: 'var(--border)' }}
            >
              <h2
                className="font-display text-base sm:text-lg font-bold"
                style={{ color: 'var(--foreground)' }}
              >
                {t.projects.courseworkTitle}
              </h2>
              <span
                className="font-mono-tech text-xs font-semibold flex-shrink-0"
                style={{ color: 'var(--muted)' }}
              >
                {t.projects.courseworkCount}
              </span>
            </div>

            <div className="divide-y" style={{ borderColor: 'var(--border)' }}>
              {courseworkProjects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="precision-trigger precision-row precision-press w-full text-left px-2.5 py-3.5 rounded-[8px] flex items-center justify-between gap-3 transition-colors"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className="font-mono-tech text-xs font-semibold flex-shrink-0"
                        style={{ color: 'var(--accent-ink)' }}
                      >
                        {project.code}
                      </span>
                      <span
                        className="font-display font-semibold text-sm sm:text-[15px] truncate"
                        style={{ color: 'var(--foreground)' }}
                      >
                        {project.title}
                      </span>
                    </div>
                    <span
                      className="block font-mono-tech text-xs truncate mt-1"
                      style={{ color: 'var(--muted)' }}
                    >
                      {project.tags.slice(0, 3).join(' · ')}
                    </span>
                  </div>

                  <span
                    className="font-mono-tech text-xs font-semibold px-2.5 py-1 rounded-[6px] flex-shrink-0 inline-flex items-center gap-1"
                    style={{
                      backgroundColor: 'var(--surface-elevated)',
                      color: 'var(--muted)',
                    }}
                  >
                    <span>{project.statusStamp[language]}</span>
                    <ArrowUpRight className="precision-arrow-diag w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </button>
              ))}
            </div>
          </div>

          <a
            href="#coursework"
            className="precision-trigger precision-press mt-4 min-h-[42px] px-3.5 py-2 rounded-[8px] border text-xs font-mono-tech font-semibold flex items-center justify-between gap-2"
            style={{
              backgroundColor: 'var(--surface-recessed)',
              borderColor: 'var(--border)',
              color: 'var(--body)',
            }}
          >
            <span>{t.nav.coursework}</span>
            <ArrowUpRight className="precision-arrow-diag w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
